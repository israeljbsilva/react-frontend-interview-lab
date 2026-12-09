import { lazy } from "react";

// O guia e a rota dedicada carregam o mesmo componente sob demanda.
const Basics = lazy(() => import("./pages/BasicsPage").then(m => ({ default: m.BasicsPage })));
const Jsx = lazy(() => import("./pages/JsxLab"));
const Hooks = lazy(() => import("./pages/HooksLabPage").then(m => ({ default: m.HooksLabPage })));
const Bindings = lazy(() => import("./pages/BindingLabPage").then(m => ({ default: m.BindingLabPage })));
const Forms = lazy(() => import("./pages/FormsLabPage").then(m => ({ default: m.FormsLabPage })));
const PerformancePage = lazy(() => import("./pages/PerformancePage").then(m => ({ default: m.PerformancePage })));
const Architecture = lazy(() => import("./pages/ArchitecturePage").then(m => ({ default: m.ArchitecturePage })));
const Agents = lazy(() => import("./pages/AgentPage").then(m => ({ default: m.AgentPage })));
const Routing = lazy(() => import("./pages/RoutingLab"));
const Theme = lazy(() => import("./pages/ThemeLab"));
const Queries = lazy(() => import("./pages/QueriesLab"));
const Data = lazy(() => import("./pages/DataLab"));
const Design = lazy(() => import("./pages/DesignLab"));
const Socket = lazy(() => import("./pages/SocketLab"));
const Locale = lazy(() => import("./pages/LocaleLab"));
const Collaboration = lazy(() => import("./pages/CollaborationLab"));

export const labSections: Record<string, string> = {
  examples: "dom-events", jsx: "react-state", hooks: "react-state", bindings: "bindings", forms: "forms",
  routing: "routing", queries: "server-state", data: "server-state", theme: "server-state", agents: "ai-ui", socket: "streaming", design: "design",
  collaboration: "collaboration", locale: "i18n", performance: "performance", architecture: "architecture",
};
export function Lab({ path }: { path: string }) {
  const [address, part] = path.split("#");
  switch (address.split("/")[1]) {
    case "jsx": return <Jsx />;
    case "examples": return <Basics />;
    case "hooks": return <Hooks only={part} />;
    case "bindings": return <Bindings only={part} />;
    case "forms": return <Forms />;
    case "performance": return <PerformancePage />;
    case "architecture": return <Architecture />;
    case "agents": return <Agents />;
    case "routing": return <Routing />;
    case "theme": return <Theme />;
    case "queries": return <Queries />;
    case "data": return <Data />;
    case "design": return <Design />;
    case "socket": return <Socket />;
    case "locale": return <Locale />;
    case "collaboration": return <Collaboration only={part} />;
    default: return null;
  }
}
