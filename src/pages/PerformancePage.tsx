import { useMemo, useState } from "react";
import { SectionLabel } from "../components/SectionLabel";
import { StudyLink } from "../components/StudyLink";

/**
 * Guia §44 — laboratório de performance. A lista limita os itens renderizados
 * com slice. Virtualização exigiria renderizar uma janela conforme o scroll.
 * Angular equivalente: CDK Virtual Scroll.
 */
/*
 * Angular equivalente: lazy route com loadComponent, CDK virtual scroll para
 * listas, NgOptimizedImage para imagens e Angular CLI/esbuild para o build.
 * CDN, Cache-Control e Web Vitals são decisões de publicação, não exclusivas
 * de React.
 */
export function PerformancePage() {
  const [filter, setFilter] = useState("");
  const records = useMemo(() => Array.from({ length: 2000 }, (_, index) => ({ id: index + 1, label: `Evidence record ${index + 1}` })), []);
  const visible = records.filter((record) => record.label.toLowerCase().includes(filter.toLowerCase())).slice(0, 30);

  return <section className="page-heading">
    <SectionLabel section="Guia §44">bundle, lazy load e performance</SectionLabel>
    <h2>Performance Lab</h2>
    <p>Para observar a rota lazy, abra Network em outra tela do guia e entre aqui pela primeira vez. Procure por PerformancePage na lista de arquivos JS. O navegador baixa o módulo quando você abre o laboratório.</p>
    <StudyLink section="performance">Abrir explicação completa de bundler e publicação →</StudyLink>
    <div className="content-grid">
      <article className="panel">
        <h3>Filtro com limite de 30 resultados</h3>
        <input aria-label="Filtrar registros" value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Filtrar 2.000 registros" />
        <p>Renderizando {visible.length} de {records.length} itens.</p>
        <ul className="virtual-list">{visible.map((record) => <li key={record.id}>{record.label}</li>)}</ul>
      </article>
      <article className="panel">
        <h3>Imagem responsiva</h3>
        {/* width/height evitam CLS; loading lazy adia imagem fora da viewport. */}
        <img className="demo-image" src="/performance-placeholder.svg" width="640" height="360" loading="lazy" alt="Placeholder de dashboard" />
        <p>Em produção: WebP/AVIF, srcset, CDN, compressão e cache.</p>
        <ul className="check-list"><li>Vite/Rollup: tree shaking + minificação</li><li>Dynamic import: code splitting</li><li>CDN: assets hashados e Cache-Control</li><li>Web Vitals: LCP, INP e CLS</li></ul>
      </article>
    </div>
  </section>;
}
