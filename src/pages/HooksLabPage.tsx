import { createContext, memo, useCallback, useContext, useDeferredValue, useEffect, useId, useMemo, useReducer, useRef, useState, useTransition } from "react";
import { Link } from "react-router-dom";
import { SectionLabel } from "../components/SectionLabel";

/**
 * Guia React §40 — laboratório separado: cada card demonstra um hook isolado.
 * Os comentários apontam o equivalente Angular para estudar os dois modelos.
 */

/*
 * Angular equivalente — propriedade simples ou Signal:
 *
 * count = signal(0);
 * increment() { this.count.update(value => value + 1); }
 * // template: <button (click)="increment()">{{ count() }}</button>
 */
function StateExample() {
  const [count, setCount] = useState(0);
  return <article id="useState" className="hook-card"><h3>1. useState</h3><p>O número no botão é count. A cada clique, o React passa a contagem anterior para a função que soma 1 e mostra o resultado na próxima renderização.</p><button className="secondary-button" onClick={() => setCount((current) => current + 1)}>Cliquei {count} vezes</button></article>;
}

/*
 * Angular equivalente — lifecycle + cleanup:
 *
 * private destroyRef = inject(DestroyRef);
 * ngOnInit() {
 *   interval(1000).pipe(takeUntilDestroyed(this.destroyRef))
 *     .subscribe(() => this.seconds.update(value => value + 1));
 * }
 */
function EffectExample() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    // O retorno limpa o timer. Angular equivalente: ngOnInit + ngOnDestroy.
    const timer = window.setInterval(() => setSeconds((current) => current + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <article id="useEffect" className="hook-card"><h3>2. useEffect</h3><p>Timer externo: {seconds}s. Troque de rota e o cleanup encerra o intervalo.</p></article>;
}

/*
 * Angular equivalente — valor derivado com Signal computed:
 *
 * input = signal(10);
 * calculation = computed(() => expensiveCalculation(this.input()));
 *
 * Um pure pipe também pode representar uma transformação derivada.
 */
function MemoExample() {
  const [input, setInput] = useState(10);
  const [unrelated, setUnrelated] = useState(0);
  const calculation = useMemo(() => {
    // Exemplo propositalmente observável de cálculo derivado.
    let result = 0;
    for (let index = 0; index < input * 100_000; index += 1) result += index % 7;
    return result;
  }, [input]);
  return <article id="useMemo" className="hook-card"><h3>3. useMemo</h3><p>Resultado memoizado: {calculation}</p><input type="number" value={input} onChange={(event) => setInput(Number(event.target.value) || 1)} /><button className="secondary-button" onClick={() => setUnrelated((value) => value + 1)}>Alterar estado sem relação ({unrelated})</button></article>;
}

const MemoChild = memo(function MemoChild({ onAction }: { onAction: () => void }) {
  // Este contador só aumenta quando o filho realmente renderiza.
  // Com React.memo + useCallback, renderizar o pai sem mudar a callback
  // não precisa renderizar este filho novamente.
  const childRenders = useRef(0);
  childRenders.current += 1;
  return <div className="hook-demo-child"><p><strong>Filho memoizado</strong></p><p>Renders do filho: <strong>{childRenders.current}</strong></p><button className="secondary-button" onClick={onAction}>Executar callback memoizado</button></div>;
});

/*
 * Angular equivalente — método da classe e change detection OnPush:
 *
 * onAction() { this.count.update(value => value + 1); }
 * // o método é passado pelo template; não há useCallback obrigatório.
 */
function CallbackExample() {
  const [count, setCount] = useState(0);
  const [parentRenders, setParentRenders] = useState(0);
  const onAction = useCallback(() => setCount((value) => value + 1), []);
  return <article id="useCallback" className="hook-card"><h3>4. useCallback</h3><p>Observe a diferença entre executar a função e recriar a referência da função.</p><div className="hook-demo-grid"><div className="hook-demo-parent"><p><strong>Pai</strong></p><p>Renders do pai: <strong>{parentRenders}</strong></p><p>Callback executada: <strong>{count}</strong> vezes</p><button className="secondary-button" onClick={() => setParentRenders((value) => value + 1)}>Renderizar pai</button></div><MemoChild onAction={onAction} /></div><p className="hint">Clique em “Renderizar pai”: o pai aumenta, mas o filho permanece. Clique em “Executar callback”: a função incrementa o contador do pai, sem trocar a referência da callback.</p></article>;
}

/*
 * Angular equivalente — referência de elemento:
 *
 * input = viewChild<ElementRef<HTMLInputElement>>('input');
 * focus() { this.input()?.nativeElement.focus(); }
 * // template: <input #input> <button (click)="focus()">Focar</button>
 */
function RefExample() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);
  return <article id="useRef" className="hook-card">
    <h3>5. useRef</h3>
    <label>Campo de busca
      <input ref={inputRef} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
    </label>
    <button className="secondary-button" onClick={() => inputRef.current?.focus()}>Focar input</button>
    <p>Input focado: <strong>{focused ? "sim" : "não"}</strong></p>
    <p className="hint">A ref dá acesso ao campo. O estado atualiza a legenda quando o foco entra ou sai.</p>
  </article>;
}

type CounterState = { value: number; status: "idle" | "running"; lastAction: string };
type CounterAction = { type: "increment" | "decrement" | "reset" };
function reducer(state: CounterState, action: CounterAction): CounterState {
  if (action.type === "reset") return { value: 0, status: "idle", lastAction: "reset" };
  if (action.type === "decrement") return { value: Math.max(0, state.value - 1), status: "running", lastAction: "decrement" };
  return { value: state.value + 1, status: "running", lastAction: "increment" };
}
/*
 * Angular equivalente — reducer/store:
 *
 * // NgRx: createReducer(initialState, on(increment, state => ...))
 * // ou service com signal state e métodos increment/reset.
 */
function ReducerExample() {
  const [state, dispatch] = useReducer(reducer, { value: 0, status: "idle", lastAction: "nenhuma" });
  return <article id="useReducer" className="hook-card"><h3>6. useReducer</h3><p>Um fluxo com valor, status e última ação coordenados por um único reducer.</p><p>Valor: <strong>{state.value}</strong> · Status: <strong>{state.status}</strong> · Última ação: <strong>{state.lastAction}</strong></p><div className="button-row"><button className="secondary-button" onClick={() => dispatch({ type: "increment" })}>dispatch increment</button><button className="secondary-button" onClick={() => dispatch({ type: "decrement" })}>dispatch decrement</button><button className="secondary-button" onClick={() => dispatch({ type: "reset" })}>dispatch reset</button></div><p className="hint">Cada botão envia uma ação; o reducer decide como atualizar todos os campos relacionados.</p></article>;
}

const ThemeContext = createContext("light");
/*
 * Angular equivalente — Dependency Injection:
 *
 * theme = inject(ThemeService).theme;
 * // qualquer componente descendente injeta o mesmo provider.
 */
function ContextChild() {
  const theme = useContext(ThemeContext);
  return <p className="context-value">Filho leu o contexto sem receber prop: <strong>{theme}</strong></p>;
}
function ContextMiddle() {
  // Este componente intermediário não precisa conhecer nem repassar o tema.
  return <div><small>Componente intermediário (não recebe theme)</small><ContextChild /></div>;
}
function ContextExample() {
  const [theme, setTheme] = useState("light");
  return <article id="useContext" className="hook-card">
    <h3>useContext · duas prévias de tema</h3>
    <p>O mesmo componente leitor aparece em dois painéis. Cada um lê o valor do seu provider.</p>
    <section><h4>Prévia A · editável</h4>
      <ThemeContext.Provider value={theme}><ContextMiddle /></ThemeContext.Provider>
      <button className="secondary-button" onClick={() => setTheme(value => value === "light" ? "dark" : "light")}>Alternar tema da prévia A</button>
    </section>
    <section><h4>Prévia B · referência clara</h4>
      <ThemeContext.Provider value="light"><ContextChild /></ThemeContext.Provider>
    </section>
  </article>;
}

/*
 * Angular equivalente — id explícito ou utilitário do design system:
 *
 * id = `field-${uniqueId}`;
 * // template: <label [attr.for]="id">Nome</label>
 */
function IdExample() {
  const id = useId();
  return <article id="useId" className="hook-card"><h3>8. useId</h3><p>O React gerou este ID para ligar o label ao input:</p><p className="context-value"><code>{id}</code></p><label htmlFor={id}>Nome acessível</label><input id={id} name="name" placeholder="Digite seu nome" /><p className="hint">Clique no label: ele foca o input porque htmlFor e id têm o mesmo valor. name="name" é outra informação, usada pelo formulário.</p></article>;
}

/*
 * Angular equivalente — defer block e CDK virtual scroll ajudam partes
 * diferentes do problema; Signals/OnPush reduzem trabalho de change detection.
 * Não existe um clone direto de useTransition.
 */
const records = Array.from({ length: 3000 }, (_, i) => "Record " + (i + 1));
const FilterResults = memo(function FilterResults({ filter }: { filter: string }) {
  const matches = records.filter(item => item.toLowerCase().includes(filter.toLowerCase()));
  return <div><p>Filtro aplicado · {filter || "(vazio)"} · {matches.length} resultados</p>
    <ul>{matches.slice(0, 5).map(item => <li key={item}>{item}</li>)}</ul></div>;
});

function PriorityExample() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [pending, startTransition] = useTransition();
  return <article id="useTransition" className="hook-card"><h3>useTransition</h3>
    <label>Busca urgente<input value={query} onChange={event => {
      const value = event.target.value;
      setQuery(value);
      startTransition(() => setFilter(value));
    }} /></label>
    <output>{pending ? "Atualizando a lista…" : "Lista atualizada"}</output><FilterResults filter={filter} />
  </article>;
}

// No Angular, um filho OnPush pode reduzir trabalho. Um debounce RxJS teria um prazo fixo.
function DeferredExample() {
  const [query, setQuery] = useState("");
  const filter = useDeferredValue(query);
  return <article id="useDeferredValue" className="hook-card"><h3>useDeferredValue</h3>
    <label>Texto para filtrar<input value={query} onChange={event => setQuery(event.target.value)} /></label>
    <p>Texto atual · {query || "(vazio)"}</p><FilterResults filter={filter} />
  </article>;
}

/*
 * Angular equivalente — service ou operador RxJS:
 *
 * search$.pipe(debounceTime(500), distinctUntilChanged())
 *
 * O service compartilha comportamento; a directive pode encapsular DOM.
 */
function useDebouncedValue<T>(value: T, delay: number) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}
function CustomHookExample() {
  const [query, setQuery] = useState("");
  const debounced = useDebouncedValue(query, 500);
  return <article id="custom-hook" className="hook-card"><h3>10. Custom hook</h3><p>O hook reutiliza comportamento, não markup.</p><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="digite rapidamente" /><p>Valor após debounce: <strong>{debounced || "—"}</strong></p></article>;
}

const IdiomaContext = createContext("pt-BR");
const dataDoPedido = new Date("2026-08-23T12:00:00Z");

// Como o DatePipe do Angular, esta transformação recebe os dados explicitamente.
function formatarData(data: Date, idioma: string) {
  return new Intl.DateTimeFormat(idioma, { dateStyle: "long", timeZone: "UTC" }).format(data);
}

function useDataFormatada(data: Date) {
  const idioma = useContext(IdiomaContext);
  return formatarData(data, idioma);
}

function DataDoPedido() {
  const texto = useDataFormatada(dataDoPedido);
  return <p>Com o idioma do contexto · <strong>{texto}</strong></p>;
}

function DataFormatadaExample() {
  const [idioma, setIdioma] = useState("pt-BR");
  return <article id="data-formatada" className="hook-card">
    <h3>Data de criação do pedido</h3>
    <label>Idioma da interface<select value={idioma} onChange={e => setIdioma(e.target.value)}>
      <option value="pt-BR">Português</option><option value="en-US">Inglês</option>
    </select></label>
    <p>Com idioma fixo · <strong>{formatarData(dataDoPedido, "pt-BR")}</strong></p>
    <IdiomaContext.Provider value={idioma}><DataDoPedido /></IdiomaContext.Provider>
  </article>;
}

export function HooksLabPage({ only }: { only?: string }) {
  const examples: Record<string, React.ComponentType> = {
    "useState": StateExample,
    "useEffect": EffectExample,
    "useMemo": MemoExample,
    "useCallback": CallbackExample,
    "useRef": RefExample,
    "useReducer": ReducerExample,
    "useContext": ContextExample,
    "useId": IdExample,
    "useTransition": PriorityExample,
    "useDeferredValue": DeferredExample,
    "custom-hook": CustomHookExample,
    "data-formatada": DataFormatadaExample,
  };
  const Selected = only && examples[only];
  if (Selected) return <Selected />;
  return <section className="page-heading"><SectionLabel section="Guia §40">Hooks Lab</SectionLabel><h2>Um hook por exemplo</h2><p>Altere cada exemplo isoladamente. Abra React DevTools para observar estado, props e renderização. No Angular, compare com lifecycle hooks, services, RxJS e Signals.</p><div className="hook-grid"><StateExample /><EffectExample /><MemoExample /><CallbackExample /><RefExample /><ReducerExample /><ContextExample /><IdExample /><PriorityExample /><DeferredExample /><CustomHookExample /><DataFormatadaExample /></div><Link className="back-link" to="/guide?section=react-state">← voltar à explicação de React, JSX e estado</Link></section>;
}
