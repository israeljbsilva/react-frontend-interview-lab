import { useEffect, useRef, useState } from "react";

// Streaming. Em Angular, um service pode encapsular o WebSocket e publicar as respostas por Observable.
export default function SocketLab() {
  const socket = useRef<WebSocket | null>(null);
  const [session, setSession] = useState(0);
  const [status, setStatus] = useState("conectando");
  const [text, setText] = useState("Revisar pedido 102");
  const [reply, setReply] = useState("");
  useEffect(() => {
    const url = new URL("/api/revisao/ws", window.location.href);
    url.protocol = location.protocol === "https:" ? "wss:" : "ws:";
    const ws = new WebSocket(url);
    socket.current = ws;
    setStatus("conectando");
    ws.onopen = () => setStatus("conectado");
    ws.onmessage = event => setReply(event.data);
    ws.onclose = () => setStatus("desconectado");
    return () => {
      ws.onopen = ws.onclose = ws.onmessage = null;
      ws.close();
    };
  }, [session]);
  return <section className="panel"><h2>Canal de revisão por WebSocket</h2>
    <p>Conexão · <strong>{status}</strong></p>
    <label>Mensagem ao revisor<input value={text} onChange={e => setText(e.target.value)} /></label>
    <div className="lab-actions">
      <button className="primary-button" disabled={status !== "conectado" || !text.trim()} onClick={() => socket.current?.send(text)}>Enviar mensagem</button>
      <button className="secondary-button" onClick={() => socket.current?.close()} disabled={status !== "conectado"}>Desconectar</button>
      <button className="secondary-button" onClick={() => setSession(n => n + 1)} disabled={status !== "desconectado"}>Reconectar</button>
    </div>
    <output>{reply || "Aguardando mensagem de resposta"}</output>
  </section>;
}
