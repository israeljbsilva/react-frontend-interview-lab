import { z } from "zod";
import type { Agent, AgentExecution, StreamEvent, ToolDefinition } from "../types";

/**
 * Guia §40.3 / §45 — o frontend não confia cegamente em JSON externo.
 * Angular equivalente: HttpClient + interceptor/service e schema Zod ou
 * validação explícita antes de expor dados ao template.
 */
const agentSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  status: z.enum(["draft", "published"]),
  tools: z.array(z.string()),
  updatedAt: z.string(),
});

const executionSchema = z.object({
  id: z.string(),
  agentId: z.string(),
  status: z.enum(["running", "waiting_approval", "completed", "failed"]),
  progress: z.number(),
  tokens: z.number(),
  decision: z.string().optional(),
  evidence: z.array(z.string()),
  events: z.array(z.object({
    id: z.string(),
    type: z.enum(["started", "tool_call", "tool_result", "approval_required", "completed", "error"]),
    message: z.string(),
    createdAt: z.string(),
    // O mock envia null para eventos sem metadados; o modelo da UI usa ausência.
    data: z.record(z.unknown()).nullish().transform(value => value ?? undefined),
  })),
});

const toolSchema = z.object({
  name: z.string(),
  description: z.string(),
  risk: z.enum(["read", "write"]),
});

async function request<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const response = await fetch(input, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!response.ok) throw new Error(`API error ${response.status}`);
  return response.json() as Promise<T>;
}

/*
 * Angular equivalente: um AgentApiService usa HttpClient:
 *
 * listAgents() { return this.http.get<Agent[]>('/api/agents'); }
 *
 * Um HttpInterceptor pode inserir auth/correlation-id; o backend ainda valida
 * o payload em runtime, assim como este módulo usa Zod.
 */

export async function listAgents(): Promise<Agent[]> {
  const parsed = z.array(agentSchema).parse(await request<unknown>("/api/agents"));
  return parsed;
}

export async function getAgent(id: string): Promise<Agent> {
  return agentSchema.parse(await request<unknown>(`/api/agents/${id}`));
}

export async function listTools(): Promise<ToolDefinition[]> {
  return z.array(toolSchema).parse(await request<unknown>("/api/tools"));
}

export async function createExecution(agentId: string): Promise<AgentExecution> {
  return executionSchema.parse(await request<unknown>("/api/executions", {
    method: "POST",
    body: JSON.stringify({ agentId }),
  }));
}

export async function approveExecution(id: string): Promise<AgentExecution> {
  return executionSchema.parse(await request<unknown>(`/api/executions/${id}/approve`, {
    method: "POST",
    headers: { "Idempotency-Key": `approval-${id}` },
  }));
}

export async function getExecution(id: string): Promise<AgentExecution> {
  return executionSchema.parse(await request<unknown>(`/api/executions/${id}`));
}

/**
 * Guia §41/§42 — SSE-like streaming via fetch. O backend envia linhas SSE.
 * Angular equivalente: HttpClient com observe:'events' ou EventSource para
 * servidor→cliente; WebSocket seria escolhido para fluxo bidirecional.
 */
export async function streamExecution(
  id: string,
  onEvent: (event: StreamEvent) => void,
  signal: AbortSignal,
): Promise<void> {
  const response = await fetch(`/api/executions/${id}/stream`, { signal });
  if (!response.ok || !response.body) throw new Error("Streaming indisponível");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const chunks = buffer.split("\n\n");
    buffer = chunks.pop() ?? "";
    for (const chunk of chunks) {
      const data = chunk.split("\n").find((line) => line.startsWith("data:"));
      if (data) onEvent(JSON.parse(data.slice(5).trim()) as StreamEvent);
    }
  }
}
