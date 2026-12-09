import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SectionLabel } from "./SectionLabel";

/** Guia §46 — teste de comportamento, não de implementação interna. */
describe("SectionLabel", () => {
  it("exibe a referência do guia e o assunto", () => {
    render(<SectionLabel section="Guia §40">estado de servidor</SectionLabel>);
    expect(screen.getByText("Guia §40")).toBeInTheDocument();
    expect(screen.getByText("estado de servidor")).toBeInTheDocument();
  });
});
