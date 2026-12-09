import { Suspense, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { curriculum, type Lesson } from "../data/studyGuide";
import { SourceLocation } from "../components/SourceLocation";
import { Lab } from "../labs";

function address(section: string, lesson?: string) {
  const query = new URLSearchParams({ section });
  if (lesson) query.set("lesson", lesson);
  return "/guide?" + query;
}

function StudyCase({ lesson }: { lesson: Lesson }) {
  const { question, answer, check } = lesson.studyCase;
  return <section>
    <h4>{question}</h4>
    <p>{answer}</p>
    <details><summary>Como conferir este raciocínio</summary><p>{check}</p></details>
  </section>;
}

function Practice({ lesson, moduleId, parentId = lesson.id }: { lesson: Lesson; moduleId: string; parentId?: string }) {
  const [open, setOpen] = useState(false);
  const terminal = ["runtime", "bun", "vite", "publicacao"].includes(lesson.id) || /^(Teste unitário|Testing Library|Playwright|Biome|Bundler$|Tree shaking|Minificação|CDN e cache)/.test(lesson.title);
  const routeLesson = lesson.path.startsWith("/routing");
  const addressNeeded = routeLesson || lesson.path === "/performance" || lesson.path === "/agents";
  return <section className="exercise-block">
    <h3>{terminal ? "Prática no projeto" : "Experimente"}</h3><p>{lesson.act}</p>
    {["/agents", "/socket"].includes(lesson.path) && <small>Este exercício usa o FastAPI local. Na raiz do projeto, inicie o backend com <code>npm run backend</code> no ambiente Python do projeto.</small>}
    {!terminal && <div className="lab-actions">
      {!addressNeeded && <button className="primary-button" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Fechar prática" : "Praticar nesta aula"}</button>}
      <Link className="study-link" to={lesson.path} state={{ studyFrom: address(moduleId, parentId) }}>
        {routeLesson ? "Abrir laboratório de pedidos" : "Abrir laboratório em tela inteira"} →
      </Link>
    </div>}
    {open && <Suspense fallback={<p role="status">Carregando exercício…</p>}><Lab path={lesson.path} /></Suspense>}
    <p><strong>O que observar</strong><br />{lesson.see}</p>
    <SourceLocation file={lesson.file} marker={lesson.marker} />
  </section>;
}

export function GuidePage() {
  const [params, setLesson] = useSearchParams();
  const id = params.get("sub") === "Bindings e fluxo de dados" ? "bindings" : params.get("section");
  const module = curriculum.find(item => item.id === id) ?? curriculum[0];
  const lesson = module.lessons.find(item => item.id === params.get("lesson") || item.examples?.some(example => example.id === params.get("lesson"))) ?? module.lessons[0];
  const index = module.lessons.indexOf(lesson);
  const moduleIndex = curriculum.indexOf(module);
  const next = module.lessons[index + 1];
  const previous = module.lessons[index - 1];
  const nextModule = curriculum[moduleIndex + 1];
  const heading = useRef<HTMLHeadingElement>(null);
  const lessonList = useRef<HTMLOListElement>(null);
  const current = module.id + "/" + lesson.id;
  const last = useRef(current);
  useEffect(() => {
    // Mantém a aula selecionada visível ao abrir um link direto ou usar Voltar.
    const list = lessonList.current;
    const link = list?.querySelector('[aria-current="page"]');
    if (list && link) {
      const visible = list.getBoundingClientRect();
      const active = link.getBoundingClientRect();
      if (active.bottom > visible.bottom) list.scrollTop += active.bottom - visible.bottom;
      else if (active.top < visible.top) list.scrollTop += active.top - visible.top;
    }
    if (last.current !== current) {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "nearest" });
      last.current = current;
    }
  }, [current]);
  return <div className="guide-layout">
    <aside className="guide-sidebar"><h2>Plano de estudos</h2>
      <label className="mobile-modules">Módulo<select value={module.id} onChange={e => setLesson({ section: e.target.value })}>
        {curriculum.map(item => <option value={item.id} key={item.id}>{item.phase} · {item.title}</option>)}
      </select></label>
      <nav aria-label="Módulos do guia">{curriculum.map((item, i) => <div key={item.id}>
        {curriculum[i - 1]?.phase !== item.phase && <h3 className="phase-title">{item.phase}</h3>}
        <Link to={address(item.id)} className={"guide-nav" + (module === item ? " active" : "")} aria-current={module === item ? "page" : undefined}>{item.title}</Link>
      </div>)}</nav>
    </aside>
    <nav className="lesson-index" aria-labelledby="lesson-index-title">
      <h2 id="lesson-index-title">Aulas deste módulo</h2>
      <ol ref={lessonList}>
        {module.lessons.map(item => <li key={item.id}>
          <Link to={address(module.id, item.id)} aria-current={item.id === lesson.id ? "page" : undefined}>
            {item.title}
          </Link>
        </li>)}
      </ol>
    </nav>
    <article className="guide-article lesson-article">
      <small>Módulo {moduleIndex + 1} de {curriculum.length} · {module.phase}</small>
      <h2>{module.title}</h2>{module.id !== "react-state" && <p>{module.goal}</p>}
      <section key={module.id + "/" + lesson.id} className="lesson-body">
        <h3 ref={heading} tabIndex={-1}>{lesson.title}</h3>
        <p>{lesson.why}</p>
        {lesson.diagram && <figure className="study-diagram"><figcaption>{lesson.diagram.title}</figcaption><img src={lesson.diagram.src} alt={lesson.diagram.alt} width="526" height="270" /></figure>}
        {lesson.concepts?.map(concept => <section key={concept.term}>
          <h4>{concept.term}</h4><p>{concept.text}</p>
          {concept.tree && <pre className="practical-code"><code>{concept.tree}</code></pre>}
        </section>)}
        <StudyCase lesson={lesson} />
        {lesson.more && <details><summary>Aprofundar o conceito</summary>{lesson.more.split("\n\n").map(text => <p key={text}>{text}</p>)}</details>}
        {lesson.practiceTitle && <h4>{lesson.practiceTitle}</h4>}
        <Practice lesson={lesson} moduleId={module.id} />
        <details><summary>Equivalente em Angular</summary><p>{lesson.angular}</p></details>
        {lesson.examples?.map(example => <section key={example.id}>
          <h4>{example.title}</h4><p>{example.why}</p>
          <StudyCase lesson={example} />
          <Practice lesson={example} moduleId={module.id} parentId={lesson.id} />
          <details><summary>Equivalente em Angular · DatePipe</summary><p>{example.angular}</p></details>
        </section>)}
        <details><summary>Como inspecionar este módulo</summary><p>{module.inspect}</p>
          <small>Chrome DevTools · macOS ⌘ ⌥ I · Windows/Linux Ctrl Shift I</small></details>
        <details><summary>Perguntas de entrevista desta aula</summary>{lesson.questions?.map(item => <details key={item.question}>
          <summary>{item.question}</summary><p>{item.answer}</p>
        </details>)}</details>
      </section>
      <nav className="lesson-footer" aria-label="Sequência de estudo">
        {previous ? <Link to={address(module.id, previous.id)}>← Aula anterior</Link> : moduleIndex > 0 && <Link to={address(curriculum[moduleIndex - 1].id)}>← Módulo anterior</Link>}
        {next ? <Link to={address(module.id, next.id)}>Próxima aula →</Link> : nextModule ? <Link to={address(nextModule.id)}>Próximo módulo · {nextModule.title} →</Link> : <Link to={address(curriculum[0].id)}>Revisar desde o início</Link>}
      </nav>
    </article>
  </div>;
}
