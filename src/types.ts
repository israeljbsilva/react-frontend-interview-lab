/**
 * Guia §40.2 / §40.3 — contratos tipados.
 * TypeScript ajuda em compile time, mas respostas externas ainda precisam ser
 * validadas em runtime com Zod. No Angular, a ideia equivalente seria usar
 * interfaces/types no .ts e validar respostas em um interceptor/service.
 */
export type AgentStatus = "draft" | "published";

export type Agent = {
  id: string;
  name: string;
  description: string;
  status: AgentStatus;
  tools: string[];
  updatedAt: string;
};

export type AgentExecution = {
  id: string;
  agentId: string;
  status: "running" | "waiting_approval" | "completed" | "failed";
  progress: number;
  tokens: number;
  decision?: string;
  evidence: string[];
  events: ExecutionEvent[];
};

export type ExecutionEvent = {
  id: string;
  type: "started" | "tool_call" | "tool_result" | "approval_required" | "completed" | "error";
  message: string;
  createdAt: string;
  data?: Record<string, unknown>;
};

export type ToolDefinition = {
  name: string;
  description: string;
  risk: "read" | "write";
};

export type StreamEvent = {
  eventId: string;
  type: "progress" | "tool_call" | "tool_result" | "approval_required" | "completed" | "error";
  message: string;
  progress: number;
  tokens: number;
};
