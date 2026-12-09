import { useState } from "react";

// Fundamentos. Em Angular, [value], (input), [disabled] e (ngSubmit) expressam estas ligações.
export function BasicsPage() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const canSearch = query.trim().length >= 3;
  return <section className="panel"><h2>Inspecione uma busca</h2>
    <p>Inspecione o botão em Elements. Digite duas letras e depois a terceira. Observe a propriedade disabled antes de enviar.</p>
    <form className="lesson-stack" onSubmit={event => {
      event.preventDefault();
      setSubmitted(query.trim());
    }}>
      <label htmlFor="search">Buscar evidências</label>
      <input id="search" value={query} onChange={event => setQuery(event.target.value)} />
      <p>Texto digitado <strong>{query || "(vazio)"}</strong></p>
      <button className="primary-button" disabled={!canSearch}>Executar busca</button>
      <output>{submitted ? "Busca enviada por “" + submitted + "”" : "Nenhuma busca enviada"}</output>
    </form>
  </section>;
}
