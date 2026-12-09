import { useState } from "react";
import { SectionLabel } from "../components/SectionLabel";

/**
 * Guia §24 — laboratório de binding.
 * Cada card isola uma relação diferente entre estado, props, eventos e DOM.
 * Angular equivalente: [property], (event), [(ngModel)], @Input e @Output.
 */
function PropertyBindingExample() {
  const [enabled, setEnabled] = useState(false);
  return <article className="hook-card"><h3>1. Property binding</h3><p>Um valor do estado controla uma propriedade do elemento DOM.</p><button className="secondary-button" onClick={() => setEnabled((value) => !value)}>Alternar enabled</button><button className="primary-button" disabled={!enabled}>Botão controlado por state</button><p className="hint">React: disabled={"{!enabled}"}. Angular: [disabled]="!enabled".</p></article>;
}

function EventBindingExample() {
  const [message, setMessage] = useState("Nenhum click ainda");
  return <article className="hook-card"><h3>2. Event binding</h3><p>Um evento do navegador chama um handler JavaScript.</p><button className="secondary-button" onClick={() => setMessage("O navegador disparou click e o handler executou")}>Disparar click</button><p>{message}</p><p className="hint">React: onClick. Angular: (click)="onClick()".</p></article>;
}

function OneWayExample() {
  const [name, setName] = useState("");
  return <article className="hook-card"><h3>3. One-way: pai → filho</h3><p><strong>Uma fonte de verdade:</strong> o pai guarda <code>name</code> e envia o valor para o filho por uma prop.</p><input aria-label="Nome no componente pai" value={name} onChange={(event) => setName(event.target.value)} placeholder="Nome no componente pai" /><OneWayChild name={name || "visitante"} onClear={() => setName("")} /><p className="binding-flow">estado do pai <strong>↓</strong> prop no filho <strong>↓</strong> tela</p><p className="hint">O filho não altera name diretamente. Para pedir uma mudança, ele dispara uma callback; o pai decide se atualiza o estado. Angular: @Input desce e @Output sobe.</p></article>;
}

function OneWayChild({ name, onClear }: { name: string; onClear: () => void }) {
  return <div className="context-value"><p>Filho recebeu prop: <strong>{name}</strong></p><button className="secondary-button" onClick={onClear}>Filho pede limpar</button></div>;
}

function TwoWayExample() {
  const [phone, setPhone] = useState("");
  return <article className="hook-card"><h3>4. Two-way: estado ↔ input</h3><p><strong>Duas ligações explícitas:</strong> o estado preenche o input e o evento devolve a digitação para o mesmo estado.</p><label htmlFor="phone-binding">Telefone</label><input id="phone-binding" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="(11) 99999-9999" /><p className="binding-flow">state <strong>→</strong> value do input · digitação <strong>→</strong> onChange <strong>→</strong> state</p><p>Estado atual: <strong>{phone || "vazio"}</strong></p><p className="hint">React não possui uma diretiva mágica: escrevemos value e onChange. Angular pode abreviar as duas ligações com [(ngModel)]="phone".</p></article>;
}

function ConditionalBindingExample() {
  const [valid, setValid] = useState(false);
  const [sent, setSent] = useState(false);
  // Angular: @if (valid) mostra a ação; @else mostra a orientação.
  return <article className="hook-card">
    <h3>Revisão de cadastro</h3>
    <label><input type="checkbox" checked={valid} onChange={event => {
      setValid(event.target.checked);
      setSent(false);
    }} /> Dados conferidos</label>
    {valid
      ? <button className="primary-button" onClick={() => setSent(true)}>Enviar cadastro</button>
      : <p>Confira os dados antes de enviar.</p>}
    {sent && <p role="status">Cadastro enviado na simulação.</p>}
  </article>;
}

export function BindingLabPage({ only }: { only?: string }) {
  const examples: Record<string, React.ComponentType> = {
    "propriedade": PropertyBindingExample,
    "evento": EventBindingExample,
    "one-way": OneWayExample,
    "two-way": TwoWayExample,
    "condicional": ConditionalBindingExample,
  };
  const Selected = only && examples[only];
  if (Selected) return <Selected />;
  return <section className="page-heading"><SectionLabel section="Guia §24">laboratório de bindings</SectionLabel><h2>Um tipo de binding por card</h2><p>Observe a direção do dado, o evento e o DOM. Depois compare cada comentário com a sintaxe Angular.</p><div className="hook-grid"><PropertyBindingExample /><EventBindingExample /><OneWayExample /><TwoWayExample /><ConditionalBindingExample /></div></section>;
}
