import { useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";

// Arquivos JSON pequenos simulam respostas paginadas; cada busca aparece em Network.
async function readPage<T>(file: string, signal: AbortSignal): Promise<T> {
  const response = await fetch("/consultas/" + file + ".json", { signal, cache: "no-store" });
  if (!response.ok) throw new Error("Falha ao carregar " + file);
  return response.json();
}

function OrdersByBranch() {
  const [started, setStarted] = useState(false);
  const [page, setPage] = useState(1);
  const profile = useQuery({
    queryKey: ["aula-consultas", "perfil"],
    queryFn: ({ signal }) => readPage<{ filial: string }>("perfil", signal),
    enabled: started,
  });
  const branch = started ? profile.data?.filial : undefined;
  // Angular: o ID da filial pode alimentar um switchMap que consulta seus pedidos.
  const orders = useQuery({
    queryKey: ["pedidos-da-filial", branch, page],
    enabled: Boolean(branch),
    queryFn: ({ signal }) => readPage<{ pedidos: number[]; totalPaginas: number }>(branch + "-" + page, signal),
    staleTime: 30_000,
  });
  return <section className="panel"><h3>Pedidos da minha filial</h3>
    <button className="secondary-button" disabled={started} onClick={() => setStarted(true)}>Carregar meu perfil</button>
    <p>Filial do perfil: <strong>{branch ?? "desconhecida"}</strong></p>
    {!branch && <p>Consulta de pedidos aguardando o ID da filial.</p>}
    {(profile.isError || orders.isError) && <p role="alert">Falha na leitura dos dados da aula.</p>}
    {branch && <><p>Chave: <code>{JSON.stringify(["pedidos-da-filial", branch, page])}</code></p>
      <p>Página {page} · {orders.isFetching ? "Buscando…" : orders.data?.pedidos.map(id => "Pedido " + id).join(", ")}</p>
      <button className="secondary-button" disabled={page === 1} onClick={() => setPage(n => n - 1)}>Página anterior</button>{" "}
      <button className="secondary-button" disabled={!orders.data || page >= orders.data.totalPaginas} onClick={() => setPage(n => n + 1)}>Próxima página</button>
    </>}
  </section>;
}

class SimulatedError extends Error {
  constructor(readonly status: number) { super("Erro simulado " + status); }
}

function RetryExample() {
  const [scenario, setScenario] = useState("temporario");
  const attempt = useRef(0);
  const [history, setHistory] = useState<string[]>([]);
  // A resposta é simulada em memória; o agendamento de retry é do TanStack Query.
  const probe = useQuery({
    queryKey: ["simulador-de-retry", scenario],
    enabled: false,
    queryFn: async () => {
      const n = ++attempt.current;
      await new Promise(resolve => setTimeout(resolve, 200));
      const status = scenario === "invalido" ? 400 : scenario === "persistente" || n === 1 ? 503 : 200;
      setHistory(items => [...items, "Tentativa " + n + " · " + status]);
      if (status !== 200) throw new SimulatedError(status);
      return status;
    },
    retry: (failures, error) => error instanceof SimulatedError && error.status === 503 && failures < 2,
    retryDelay: n => 500 * 2 ** n,
  });
  return <section className="panel"><h3>Repetir uma leitura que falhou</h3>
    <label>Cenário simulado<select value={scenario} disabled={probe.isFetching} onChange={e => { setScenario(e.target.value); setHistory([]); }}>
      <option value="temporario">503 uma vez, depois sucesso</option>
      <option value="persistente">503 em todas as tentativas</option>
      <option value="invalido">400 · parâmetro inválido</option></select></label>
    <button className="secondary-button" disabled={probe.isFetching} onClick={() => { attempt.current = 0; setHistory([]); void probe.refetch(); }}>Testar leitura</button>
    <ol aria-live="polite">{history.map(item => <li key={item}>{item}</li>)}</ol>
    {history.length > 0 && <p>{probe.isFetching ? "Consulta em andamento…" : probe.isError ? "Consulta encerrada com erro." : "Consulta concluída."}</p>}
  </section>;
}

export default function QueriesLab() {
  return <div className="lesson-stack"><OrdersByBranch /><RetryExample /></div>;
}
