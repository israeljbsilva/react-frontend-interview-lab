import { useEffect, useRef, useState } from "react";
import { ReactFlow, useNodesState } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { EditorView } from "@codemirror/view";
import * as Y from "yjs";

// Visualização. O estado guarda coordenadas e IDs; Angular também pode usar um editor de grafos.
function Workflow() {
  const [nodes, , onNodesChange] = useNodesState([
    { id: "input", position: { x: 0, y: 0 }, data: { label: "Receber pedido" } },
    { id: "review", position: { x: 220, y: 40 }, data: { label: "Revisar risco" } },
  ]);
  return <article id="grafo" className="panel"><h3>React Flow</h3><p>Arraste “Revisar risco”. A aresta acompanha o nó pelo ID.</p>
    <div style={{ height: 220 }}><ReactFlow nodes={nodes} edges={[{ id: "passo", source: "input", target: "review" }]} onNodesChange={onNodesChange} fitView /></div>
    <output>{nodes.map(node => node.data.label + " (" + Math.round(node.position.x) + ", " + Math.round(node.position.y) + ")").join(" · ")}</output>
  </article>;
}

// Edição. No Angular, inicialize a view após montar o elemento e destrua-a em ngOnDestroy.
const initialRule = "total > 100";

// A aplicação interpreta uma linguagem pequena: campo, operador e limite em reais.
function explainRule(rule: string, amount: string) {
  const parts = /^total\s*(>=|>)\s*(\d+(?:[.,]\d{1,2})?)$/.exec(rule.trim());
  if (!parts) return "Regra inválida. Use total > 100 ou total >= 100. O limite aceita até duas casas decimais.";
  if (!/^\d+(?:[.,]\d{1,2})?$/.test(amount.trim())) return "Informe um total válido, como 120 ou 99,90.";
  const total = Number(amount.trim().replace(",", "."));
  const limit = Number(parts[2].replace(",", "."));
  if (![total, limit].every(n => Number.isSafeInteger(Math.round(n * 100)))) return "Valor fora do intervalo aceito.";
  const inclusive = parts[1] === ">=";
  const matches = inclusive ? total >= limit : total > limit;
  return `${total} ${parts[1]} ${limit} → ${matches ? "verdadeiro: enviar para revisão." : "falso: seguir sem revisão."}`;
}

function RuleEditor() {
  const host = useRef<HTMLDivElement>(null);
  const [rule, setRule] = useState(initialRule);
  const [amount, setAmount] = useState("120");
  useEffect(() => {
    const view = new EditorView({ doc: initialRule, parent: host.current!,
      extensions: [
        EditorView.contentAttributes.of({ "aria-label": "Regra de revisão" }),
        EditorView.updateListener.of(update => {
          if (update.docChanged) setRule(update.state.doc.toString());
        }),
      ],
    });
    return () => view.destroy();
  }, []);
  return <article id="editor" className="panel"><h3>CodeMirror</h3>
    <p>Edite a regra de revisão. Experimente trocar &gt; por &gt;= quando o pedido tiver exatamente o valor do limite.</p>
    <div ref={host} /><small>{rule.length} caracteres</small>
    <p><label>Total do pedido (R$) <input inputMode="decimal" value={amount} onChange={event => setAmount(event.target.value)} /></label></p>
    <output aria-live="polite">{explainRule(rule, amount)}</output>
  </article>;
}

// Colaboração. Y.Doc e Y.Text independem de React; no Angular podem viver em um service.
function Replicas() {
  const [docs] = useState(() => [new Y.Doc(), new Y.Doc()]);
  const [texts, setTexts] = useState(["", ""]);
  function refresh() { setTexts(docs.map(doc => doc.getText("nota").toString())); }
  function append(index: number) {
    const note = docs[index].getText("nota");
    note.insert(note.length, index === 0 ? "A" : "B");
    refresh();
  }
  function sync() {
    const [left, right] = docs.map(doc => Y.encodeStateAsUpdate(doc));
    Y.applyUpdate(docs[0], right);
    Y.applyUpdate(docs[1], left);
    refresh();
  }
  return <article id="replicas" className="panel"><h3>Yjs · duas réplicas locais</h3>
    <p>Simule dois editores desconectados. Acrescente uma letra em cada lado e sincronize duas vezes. Compare os textos após cada troca.</p>
    {texts.map((value, index) => <p key={index}><button className="secondary-button" onClick={() => append(index)}>Escrever em {index === 0 ? "A" : "B"}</button> <output>{value || "(vazio)"}</output></p>)}
    <button className="primary-button" onClick={sync}>Sincronizar réplicas</button>
  </article>;
}

export default function CollaborationLab({ only }: { only?: string }) {
  if (only === "grafo") return <Workflow />;
  if (only === "editor") return <RuleEditor />;
  if (only === "replicas") return <Replicas />;
  return <section className="lesson-stack"><h2>Edição de um fluxo de revisão</h2><Workflow /><RuleEditor /><Replicas /></section>;
}
