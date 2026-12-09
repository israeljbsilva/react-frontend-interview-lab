import { useState } from "react";

// Aula JSX e TSX. Em Angular, o contrato seria definido por inputs tipados
// e o pai usaria [numero]="102" e [pago]="pago" no template.
type PedidoProps = { numero: number; pago: boolean };

function ResumoPedido({ numero, pago }: PedidoProps) {
  return <p>Pedido {numero} · <strong>{pago ? "Pago" : "Pendente"}</strong></p>;
}

export default function JsxLab() {
  const [pago, setPago] = useState(false);
  return <section className="panel">
    <h3>Resumo de dois pedidos</h3>
    <ResumoPedido numero={101} pago={true} />
    <ResumoPedido numero={102} pago={pago} />
    <button className="secondary-button" onClick={() => setPago(atual => !atual)}>
      {pago ? "Reabrir pedido 102" : "Marcar pedido 102 como pago"}
    </button>
  </section>;
}
