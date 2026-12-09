/**
 * Guia §43 / §47 — visualização didática de fluxo. Em produção, este ponto
 * pode usar React Flow ou D3. Angular equivalente: SVG no template, ou uma
 * biblioteca como ngx-graph/D3 integrada em um componente.
 */
export function FlowGraph() {
  return <div className="flow-graph" aria-label="Fluxo do agente">
    <div className="flow-node">Entrada</div><span>→</span><div className="flow-node accent">Tool call</div><span>→</span><div className="flow-node">Evidência</div><span>→</span><div className="flow-node success">Decisão</div>
  </div>;
}
