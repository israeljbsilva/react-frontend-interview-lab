import { expect, test } from "bun:test";
import { allowsImport } from "../src/lib/layers";

test("uma feature pode depender de shared e shared não depende da feature", () => {
  expect(allowsImport("features", "shared")).toBe(true);
  expect(allowsImport("shared", "features")).toBe(false);
});
