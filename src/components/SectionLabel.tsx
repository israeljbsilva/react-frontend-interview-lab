import type { ReactNode } from "react";

type Props = { section: string; children: ReactNode };

/** Guia §39 — rótulo que conecta a prática ao material teórico. */
export function SectionLabel({ section, children }: Props) {
  return <span className="section-label"><strong>{section}</strong> {children}</span>;
}
