import { Link, useSearchParams } from "react-router-dom";
import content from "../data/aiStudy.json";

const modules = [
  { title: "Fundamentos de modelos", lessons: ["llm", "contexto"] },
  { title: "Agentes e integrações", lessons: ["ferramentas", "skills", "mcp"] },
  { title: "Conhecimento e adaptação", lessons: ["rag", "fine-tuning"] },
  { title: "Engenharia de IA", lessons: ["producao", "evals", "sdd"] },
];
const ordered = modules.flatMap(module => module.lessons);
const libraryUrl = "/ia?aula=biblioteca";
const address = (id: string) => "/ia?aula=" + id;

export default function AiGuide() {
  const [params, setParams] = useSearchParams();
  const requested = params.get("aula");
  const library = requested === "biblioteca";
  const lesson = content.items.find(item => item.id === requested) ?? content.items[0];
  const chapter = content.chapters.find(item => item.n === Number(params.get("cap"))) ?? content.chapters[16];
  const module = modules.find(item => item.lessons.includes(lesson.id)) ?? modules[0];
  const position = ordered.indexOf(lesson.id);
  const links = library
    ? content.chapters.map(item => ({ title: item.title, url: libraryUrl + "&cap=" + item.n, active: item.n === chapter.n }))
    : module.lessons.map(id => ({ title: content.items.find(item => item.id === id)!.title, url: address(id), active: id === lesson.id }));
  const moduleLinks = [...modules.map(item => ({ title: item.title, id: item.lessons[0] })), { title: "Guia full stack completo", id: "biblioteca" }];
  const current = library ? "biblioteca" : module.lessons[0];
  return <div className="guide-layout ai-guide">
    <aside className="guide-sidebar"><h2>Plano de estudos</h2>
      <label className="mobile-modules">Módulo<select aria-label="Módulo" value={current} onChange={e => setParams({ aula: e.target.value })}>
        {moduleLinks.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
      </select></label>
      <nav aria-label="Módulos de inteligência artificial">
        {moduleLinks.map(item => <Link key={item.id} to={address(item.id)} className={"guide-nav" + (current === item.id ? " active" : "")}
          aria-current={current === item.id ? "page" : undefined}>{item.title}</Link>)}
      </nav>
    </aside>
    <nav className="lesson-index" aria-labelledby="ai-index-title">
      <h2 id="ai-index-title">{library ? "Capítulos do guia" : "Aulas deste módulo"}</h2>
      <ol>{links.map(item => <li key={item.url}><Link to={item.url} aria-current={item.active ? "page" : undefined}>{item.title}</Link></li>)}</ol>
    </nav>
    {library ? <article className="guide-article lesson-article"><h2>Guia full stack completo</h2>
      <iframe key={chapter.n} title="Leitura do guia full stack original" src={"/guia/fullstack-original.html#cap-" + chapter.n} />
    </article> : <article className="guide-article lesson-article">
      <small>Módulo {modules.indexOf(module) + 1} de {modules.length}</small><h2>{module.title}</h2>
      <section className="lesson-body"><h3>{lesson.title}</h3>
      <h3>{lesson.question}</h3><p>{lesson.concept}</p>
      {lesson.terms.map(term => <section key={term.name}><h4>{term.name}</h4><p>{term.meaning}</p></section>)}
      <h3>Exemplo passo a passo</h3>
      <ol>{lesson.steps.map(step => <li key={step}>{step}</li>)}</ol>
      <h3>{lesson.label} · Spotlight Chat</h3><p>{lesson.connection}</p>
      <p>Onde conferir no repositório <code>spotlight-chat/{lesson.file}:{lesson.line}</code></p>
      <details key={lesson.id}><summary>Perguntas de entrevista desta aula</summary>
        {lesson.questions.map(item => <details key={item.question}>
          <summary>{item.question}</summary><p>{item.answer}</p>
        </details>)}
      </details>
      <Link className="study-link" to={"/ia?aula=biblioteca&cap=" + lesson.chapter}>Ler o capítulo {lesson.chapter} do guia original →</Link>
      </section>
      <nav className="lesson-footer" aria-label="Sequência de IA">
        {position > 0 && <Link to={"/ia?aula=" + ordered[position - 1]}>← Aula anterior</Link>}
        {position + 1 < ordered.length && <Link to={"/ia?aula=" + ordered[position + 1]}>Próxima aula →</Link>}
      </nav>
    </article>}
  </div>;
}
