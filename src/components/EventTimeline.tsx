import type { ExecutionEvent } from "../types";

/**
 * Guia §41.2 — uma timeline torna uma execução de IA auditável. Angular
 * equivalente: *ngFor sobre eventos + @Input() events no componente.
 */
export function EventTimeline({ events }: { events: ExecutionEvent[] }) {
  return <ol className="timeline" aria-label="Etapas da execução">
    {events.map((event) => <li key={event.id}>
      <span className={`event-dot ${event.type}`} aria-hidden="true" />
      <div><strong>{event.type}</strong><p>{event.message}</p><small>{new Date(event.createdAt).toLocaleTimeString("pt-BR")}</small></div>
    </li>)}
  </ol>;
}
