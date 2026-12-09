import type { ToolDefinition } from "../types";

export function ToolBadge({ tool }: { tool: ToolDefinition }) {
  return <span className={`tool-badge ${tool.risk}`} title={tool.description}>{tool.name} · {tool.risk}</span>;
}
