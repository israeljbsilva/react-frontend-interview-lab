import { memo } from "react";
import { Link } from "react-router-dom";
import { useUIStore } from "../store/uiStore";

// Cada painel assina seu próprio campo e ação. memo isola renders vindos do pai
// para facilitar a observação dos seletores no React DevTools Profiler.
const ThemeReader = memo(function ThemeReader() {
  const darkMode = useUIStore(state => state.darkMode);
  const toggle = useUIStore(state => state.toggleDarkMode);
  return <section><h4>Tema do guia</h4><code>state =&gt; state.darkMode</code>
    <p><output>darkMode = {String(darkMode)}</output></p>
    <button className="secondary-button" onClick={toggle}>Alternar tema pela prática</button>
  </section>;
});

const FilterReader = memo(function FilterReader() {
  const severity = useUIStore(state => state.severity);
  const setSeverity = useUIStore(state => state.setSeverity);
  return <section><h4>Filtro de alertas</h4><code>state =&gt; state.severity</code>
    <p><label>Severidade <select value={severity} onChange={e => setSeverity(e.target.value === "alta" ? "alta" : "todas")}>
      <option value="todas">Todas</option><option value="alta">Alta</option>
    </select></label></p>
    <ul><li>Bateria crítica · alta</li>{severity === "todas" && <li>Revisão programada · baixa</li>}</ul>
  </section>;
});

const MenuReader = memo(function MenuReader() {
  const open = useUIStore(state => state.menuOpen);
  const toggle = useUIStore(state => state.toggleMenu);
  return <section><h4>Menu de estudo</h4><code>state =&gt; state.menuOpen</code>
    <p><button className="secondary-button" aria-expanded={open} onClick={toggle}>{open ? "Fechar menu" : "Abrir menu"}</button></p>
    {open && <Link to="/guide?section=react-state&lesson=usecontext">Comparar com as prévias de useContext</Link>}
  </section>;
});

export default function ThemeLab() {
  return <section className="panel"><h3>Uma store, três seletores</h3>
    <p>Escolha a severidade Alta. Depois abra o menu e alterne o tema. Observe a lista de alertas depois de cada ação.</p>
    <ThemeReader /><FilterReader /><MenuReader />
  </section>;
}
