type Props = { label: string; value: string; detail: string };

/** Guia §44 — componente visual pequeno e reutilizável. Angular equivalente:
 * componente standalone com @Input() label/value/detail. */
export function StatCard({ label, value, detail }: Props) {
  return <article className="stat-card"><span>{label}</span><strong>{value}</strong><small>{detail}</small></article>;
}
