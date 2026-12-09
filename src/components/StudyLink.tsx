import type { ReactNode } from "react";
import { Link } from "react-router-dom";

/** Link contextual: o exemplo e a explicação ficam na mesma aplicação. */
export function StudyLink({ section, children = "Estudar este conceito" }: { section: string; children?: ReactNode }) {
  return <Link className="study-link" to={`/guide?section=${section}`}>{children}</Link>;
}
