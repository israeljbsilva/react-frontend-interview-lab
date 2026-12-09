import { lazy, Suspense } from "react";
import { Link, Navigate, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { useUIStore } from "./store/uiStore";
import { Lab, labSections } from "./labs";

const Guide = lazy(() => import("./pages/GuidePage").then(m => ({ default: m.GuidePage })));

const AiGuide = lazy(() => import("./pages/AiGuide"));

function ThemeButton() {
  const ai = useLocation().pathname.replace(/\/$/, "") === "/ia";
  const dark = useUIStore(state => ai ? state.aiDarkMode : state.darkMode);
  const toggle = useUIStore(state => ai ? state.toggleAiTheme : state.toggleDarkMode);
  return <button className="theme-button" onClick={toggle} aria-label="Alternar tema">{dark ? "Tema claro" : "Tema escuro"}</button>;
}

function AreaHeader({ title }: { title: string }) {
  return <header className="topbar"><div>
    <Link to="/" className="area-back">← Áreas de estudo</Link>
    <h1>{title}</h1>
  </div><ThemeButton /></header>;
}

function Portal() {
  const location = useLocation();
  if (new URLSearchParams(location.search).has("section")) {
    return <Navigate replace to={"/guide" + location.search + location.hash} />;
  }
  return <main className="study-portal">
    <header><h1>Áreas de estudo</h1><ThemeButton /></header>
    <nav className="area-list" aria-label="Áreas de estudo">
      <Link to="/guide" className="area-card frontend-card"><h2>Frontend</h2><p>React, Angular e laboratórios de interface.</p><span aria-hidden="true">→</span></Link>
      <Link to="/ia" className="area-card intelligence-card"><h2>Inteligência artificial</h2><p>LLMs, agentes e estudos de caso do Spotlight Chat.</p><span aria-hidden="true">→</span></Link>
    </nav>
  </main>;
}

function Frontend() {
  const location = useLocation();
  const moduleId = labSections[location.pathname.split("/")[1]];
  const returnTo = location.state?.studyFrom ?? "/guide?section=" + moduleId;
  return <>
    <AreaHeader title="Frontend" />
    <nav className="nav" aria-label="Navegação de frontend">
      <NavLink to="/guide">Guia de frontend</NavLink><NavLink to="/hooks">Hooks Lab</NavLink>
      <NavLink to="/bindings">Bindings Lab</NavLink><NavLink to="/forms">Forms Lab</NavLink>
      <NavLink to="/routing">Rotas Lab</NavLink><NavLink to="/performance">Performance Lab</NavLink>
    </nav>
    <main className="main-content">
      {moduleId && <Link to={returnTo} className="study-link">← Voltar à aula</Link>}
      <Routes>
        <Route path="/guide" element={<Guide />} />
        {Object.keys(labSections).map(path => <Route key={path} path={path === "routing" ? "/routing/*" : "/" + path} element={<Lab path={"/" + path + location.hash} />} />)}
        <Route path="*" element={<section className="panel"><h2>Página não encontrada</h2><Link to="/">Áreas de estudo</Link></section>} />
      </Routes>
    </main>
  </>;
}

export default function App() {
  const ai = useLocation().pathname.replace(/\/$/, "") === "/ia";
  const dark = useUIStore(state => ai ? state.aiDarkMode : state.darkMode);
  return <div className={dark ? "app dark" : "app"}>
    <Suspense fallback={<p role="status">Carregando área…</p>}>
      <Routes>
        <Route path="/" element={<Portal />} />
        <Route path="/ia" element={<div className="ai-environment"><AreaHeader title="Inteligência artificial" />
          <main className="main-content"><AiGuide /></main></div>} />
        <Route path="*" element={<Frontend />} />
      </Routes>
    </Suspense>
  </div>;
}
