import { useEffect, useState } from "react";

// Cada trecho é lido do próprio arquivo. Ao mover o símbolo, o guia acompanha sua linha.
const files = import.meta.glob<string>([
  "/src/pages/{BasicsPage,JsxLab,HooksLabPage,BindingLabPage,RoutingLab,SocketLab,QueriesLab,DataLab,AgentPage,CollaborationLab,LocaleLab,DesignLab,PerformancePage}.tsx",
  "/src/components/{AgentForm.tsx,SectionLabel.test.tsx}", "/src/lib/{layers,api}.ts",
  "/src/labs.tsx", "/quality/layers.test.ts", "/src/store/uiStore.ts",
  "/vite.config.ts", "/nginx.conf", "/Dockerfile", "/package.json", "/e2e/study.spec.ts",
], { query: "?raw", import: "default" });

export function SourceLocation({ file, marker }: { file: string; marker: string }) {
  const [source, setSource] = useState("");
  useEffect(() => {
    let current = true;
    setSource("");
    files["/" + file]?.().then(text => { if (current) setSource(text); });
    return () => { current = false; };
  }, [file]);
  const lines = source.split("\n");
  const index = lines.findIndex(line => line.includes(marker));
  return <details className="source-location"><summary>Código · {file}{index >= 0 ? ":" + (index + 1) : ""}</summary>
    <pre><code>{index < 0 ? marker : lines.slice(index, index + 7).map((line, i) => (index + i + 1) + "  " + line).join("\n")}</code></pre>
  </details>;
}
