import { useState } from "react";

import { allowsImport, layers } from "../lib/layers";

// Recorte didático dos imports estáticos do rogue-skydogg-ui.
const uiBoundary = {
  files: ["src/components/ui/**/*.{ts,tsx}"],
  rules: {
    "no-restricted-imports": ["error", {
      patterns: [{
        regex: "^(@/pages/|(?:\\.\\./)+pages/)",
        message: "UI compartilhada deve receber ações por props. Evite importar páginas.",
      }],
    }],
  },
} as const;

const examples = [
  { file: "src/pages/AlertsPage.tsx", target: "@/components/ui/button", detail: "Import real. A página de alertas usa o botão. A regra é aplicada apenas a arquivos de components/ui.", code: 'import { Button } from "@/components/ui/button";' },
  { file: "src/components/ui/button.tsx", target: "@/lib/utils", detail: "Import real. O botão usa cn para compor classes CSS e continua independente das páginas.", code: 'import { cn } from "@/lib/utils";' },
  { file: "src/components/ui/button.tsx", target: "@/pages/AlertsPage", detail: "Mudança hipotética. O botão passaria a carregar a página que já depende dele. Deixe a página fornecer a ação via onClick.", code: 'import "@/pages/AlertsPage";' },
];

function RogueBoundary() {
  const [selected, setSelected] = useState(0);
  const example = examples[selected];
  const pattern = new RegExp(uiBoundary.rules["no-restricted-imports"][1].patterns[0].regex);
  const blocked = example.file.startsWith("src/components/ui/") && pattern.test(example.target);
  return <section>
    <h3>Como proteger o botão do rogue-skydogg-ui?</h3>
    <p>Este projeto combina páginas, funcionalidades e componentes de UI. O alias @/ aponta para src/. Podemos proteger o botão compartilhado mantendo a estrutura atual.</p>
    <pre className="practical-code"><code>{`src/
  pages/AlertsPage.tsx       → tela de alertas
  features/alerts/           → funcionalidade de alertas
  components/ui/button.tsx   → botão reutilizável
  lib/utils.ts              → utilitários`}</code></pre>
    <label>Import para analisar<select value={selected} onChange={event => setSelected(Number(event.target.value))}>
      {examples.map((item, index) => <option key={item.target} value={index}>{["Página usa Button", "Button usa cn", "Button importa AlertsPage"][index]}</option>)}
    </select></label>
    <p>Arquivo que contém o import: <code>{example.file}</code></p>
    <pre className="practical-code"><code>{example.code}</code></pre>
    <p aria-live="polite"><strong>{blocked ? "Bloqueado" : "Permitido"}</strong> · {example.detail}</p>
    <h4>Como rodar essa checagem no projeto real?</h4>
    <p>O projeto já tem ESLint e o script lint. A proposta abaixo é um bloco adicional para a chamada tseslint.config em eslint.config.js. Ele verifica imports estáticos de páginas pelos caminhos mostrados, inclusive ../../pages/. No simulador acima, a seleção ilustra a regra; no terminal, o ESLint lê os arquivos.</p>
    <pre className="practical-code"><code>{JSON.stringify(uiBoundary, null, 2)}</code></pre>
    <p>Depois de incluir o bloco na configuração, execute na raiz do rogue-skydogg-ui:</p>
    <pre className="practical-code"><code>{"npx eslint src/components/ui/button.tsx\nnpm run lint"}</code></pre>
    <p>O primeiro comando verifica o botão. O segundo roda o lint do projeto inteiro. Se um import corresponder ao padrão proibido, o ESLint informa arquivo, linha e mensagem e termina com erro. Esse mesmo comando pode ser usado no CI.</p>
  </section>;
}

export function ArchitecturePage() {
  const [from, setFrom] = useState("features");
  const [target, setTarget] = useState("shared");
  return <section className="panel"><h2>Fronteiras de importação</h2><p>Uma feature de aprovação pode usar um botão compartilhado. Inverta as camadas e observe qual dependência passaria a levar regras do produto para o botão.</p>
    <label>Camada que importa<select value={from} onChange={e => setFrom(e.target.value)}>{layers.map(layer => <option key={layer}>{layer}</option>)}</select></label>
    <label>Camada importada<select value={target} onChange={e => setTarget(e.target.value)}>{layers.map(layer => <option key={layer}>{layer}</option>)}</select></label>
    <p aria-live="polite"><strong>{from === target ? "Mesma camada · examine a fronteira entre slices." : allowsImport(from, target) ? "Permitido · a dependência aponta para baixo." : "Bloqueado · a dependência aponta para cima."}</strong></p>
    <p>Esse predicado verifica um par de camadas. Em um repositório, uma fitness function precisa extrair os imports reais e aplicar a regra a cada par no CI.</p>
    <RogueBoundary />
  </section>;
}
