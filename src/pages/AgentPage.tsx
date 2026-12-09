import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { approveExecution, createExecution, getExecution, listAgents, listTools, streamExecution } from "../lib/api";
import { EventTimeline } from "../components/EventTimeline";
import { FlowGraph } from "../components/FlowGraph";
import { SectionLabel } from "../components/SectionLabel";
import { ToolBadge } from "../components/ToolBadge";
import type { AgentExecution, StreamEvent } from "../types";
import { StudyLink } from "../components/StudyLink";

/**
 * Guia §40.2 / §41 / §42 — estado de servidor com TanStack Query e streaming
 * incremental. Angular equivalente: service + Observable/RxJS, async pipe,
 * Signals ou NgRx; EventSource/WebSocket para tempo real.
 */
/*
 * Angular equivalente:
 *
 * agents$ = this.agentService.list();
 * execution = signal<AgentExecution | null>(null);
 * // template usa async pipe/@if/@for para loading, erro e timeline.
 * // mutations ficam no service; o componente reage ao Observable/Signal.
 */
export function AgentPage() {
  const queryClient = useQueryClient();
  const agents = useQuery({ queryKey: ["agents"], queryFn: listAgents });
  const tools = useQuery({ queryKey: ["tools"], queryFn: listTools });
  const [execution, setExecution] = useState<AgentExecution | null>(null);
  const [streamError, setStreamError] = useState("");
  const [streaming, setStreaming] = useState(false);

  const startExecution = useMutation({
    mutationFn: (agentId: string) => createExecution(agentId),
    onSuccess: (created) => setExecution(created),
  });
  const approve = useMutation({
    mutationFn: () => approveExecution(execution!.id),
    onSuccess: (updated) => { setExecution(updated); queryClient.invalidateQueries({ queryKey: ["agents"] }); },
  });

  const snapshot = useMutation({
    mutationFn: getExecution,
    onSuccess: updated => setExecution(current => current?.id === updated.id ? updated : current),
  });

  useEffect(() => {
    if (!execution || execution.status === "completed" || execution.status === "failed") return;
    const controller = new AbortController();
    setStreamError("");
    setStreaming(true);
    streamExecution(execution.id, (event: StreamEvent) => {
      setExecution((current) => current && current.id === execution.id && !current.events.some(item => item.id === event.eventId) ? {
        ...current,
        progress: event.progress,
        tokens: event.tokens,
        status: event.type === "approval_required" ? "waiting_approval" : event.type === "completed" ? "completed" : "running",
        events: [...current.events, { id: event.eventId, type: event.type === "progress" ? "started" : event.type, message: event.message, createdAt: new Date().toISOString() }],
      } : current);
    }, controller.signal).catch(() => {
      if (!controller.signal.aborted) setStreamError("A conexão foi interrompida. Recarregue o snapshot para consultar o estado no servidor.");
    }).finally(() => { if (!controller.signal.aborted) setStreaming(false); });
    return () => controller.abort();
  }, [execution?.id]);

  return <>
    <section className="page-heading"><SectionLabel section="Guia §41">produto IA</SectionLabel><h2>Configure e observe um agente</h2><p>O mock representa uma interface de risco: ferramentas, progresso, evidências e aprovação humana.</p><StudyLink section="ai-ui">Estudar tool calling e aprovação humana →</StudyLink> <StudyLink section="streaming">Estudar SSE e estados parciais →</StudyLink></section>
    <div className="content-grid wide">
      <section className="panel"><h3>Agentes disponíveis</h3>{agents.isPending && <p>Carregando…</p>}{agents.error && <p className="error-text">Não foi possível carregar os agentes.</p>}{agents.data?.map((agent) => <article className="agent-row" key={agent.id}><div><strong>{agent.name}</strong><p>{agent.description}</p><small>{agent.status}</small></div><button className="primary-button" onClick={() => startExecution.mutate(agent.id)} disabled={startExecution.isPending}>Executar</button></article>)}</section>
      <section className="panel"><h3>Tool calling permitido</h3>{tools.data?.map((tool) => <ToolBadge key={tool.name} tool={tool} />)}<p className="hint">O modelo não acessa o banco. O backend valida o nome e os argumentos da ferramenta.</p></section>
    </div>
    {execution && <section className="execution-layout"><article className="panel execution-main"><div className="execution-header"><div><SectionLabel section="Guia §41.2">timeline auditável</SectionLabel><h3>Execução {execution.id}</h3></div><span className={`status status-${execution.status}`}>{execution.status}</span></div><div className="progress"><span style={{ width: `${execution.progress}%` }} /></div><p>{execution.progress}% · {execution.tokens} tokens {streaming && "· recebendo eventos…"}</p><EventTimeline events={execution.events} />{execution.status === "waiting_approval" && <button className="primary-button" onClick={() => approve.mutate()} disabled={approve.isPending}>{approve.isPending ? "Aprovando…" : "Aprovar decisão"}</button>}</article><aside className="panel"><SectionLabel section="Guia §43">evidências</SectionLabel><h3>{execution.decision ?? "Aguardando decisão"}</h3><ul className="evidence-list">{execution.evidence.map((item) => <li key={item}>{item}</li>)}</ul><FlowGraph /></aside></section>}
    {startExecution.isError && <p role="alert">Falha ao iniciar a execução. Tente novamente.</p>}
    {approve.isError && <p role="alert">Falha ao aprovar. Consulte o snapshot para verificar o estado atual.</p>}
    {snapshot.isError && <p role="alert">Falha ao consultar o snapshot.</p>}
    {streamError && <p role="alert">{streamError}</p>}
    <button className="secondary-button" onClick={() => execution && snapshot.mutate(execution.id)} disabled={!execution || snapshot.isPending}>Recarregar snapshot (cache/API)</button>
  </>;
}
