import { expect, test } from "@playwright/test";
import { curriculum } from "../src/data/studyGuide";

test("do guia à URL de um pedido, com filtro e histórico", async ({ page }) => {
  await page.goto("/guide?section=routing");
  await page.getByRole("link", { name: "Abrir laboratório de pedidos" }).click();
  await page.getByRole("link", { name: "Somente pagos" }).click();
  await expect(page).toHaveURL(/status=pago/);
  await expect(page.getByRole("link", { name: "Pedido 101" })).toHaveCount(0);
  await page.getByRole("link", { name: "Pedido 102" }).click();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Pedido 102" })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/status=pago/);
  await page.getByRole("link", { name: "Testar pedido inexistente" }).click();
  await expect(page.getByText("Pedido inexistente.", { exact: false })).toBeVisible();
});

test("cada aula abre por URL e aponta para uma linha de código real", async ({ page }) => {
  test.setTimeout(120000);
  for (const module of curriculum) {
    for (const lesson of module.lessons) {
      await page.goto("/guide?section=" + module.id + "&lesson=" + lesson.id);
      await expect(page.getByRole("heading", { name: lesson.title, exact: true }).last()).toBeVisible();
      const items = [lesson, ...(lesson.examples ?? [])];
      await expect(page.locator(".source-location > summary")).toHaveText(items.map(() => /:\d+$/));
      for (const item of items) {
        await expect(page.getByRole("heading", { name: item.studyCase.question, exact: true })).toBeVisible();
      }
    }
  }
});

test("as práticas de cache, tradução, colaboração, UI e arquitetura respondem", async ({ page }) => {
  await page.goto("/data");
  const balance = page.getByText(/^Saldo /);
  await expect(balance).toContainText("5");
  await page.getByLabel("Simular recusa do recebimento").check();
  await page.getByRole("button", { name: "Receber uma unidade" }).click();
  await expect(page.getByRole("status").filter({ hasText: "recusada" })).toBeVisible();
  await expect(balance).toContainText("5");
  await page.goto("/locale");
  await page.getByLabel("Idioma").selectOption("en-US");
  await expect(page.getByRole("heading", { name: "Estimate" })).toBeVisible();
  await page.goto("/collaboration#replicas");
  await page.getByRole("button", { name: "Escrever em A" }).click();
  await page.getByRole("button", { name: "Escrever em B" }).click();
  await page.getByRole("button", { name: "Sincronizar réplicas" }).click({ clickCount: 2 });
  const texts = await page.locator("#replicas output").allTextContents();
  expect(texts[0]).toMatch(/^(AB|BA)$/);
  expect(texts[1]).toBe(texts[0]);
  await page.goto("/design");
  const trigger = page.getByRole("button", { name: "Revisar pedido" });
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await page.goto("/architecture");
  await page.getByLabel("Camada que importa").selectOption("shared");
  await page.getByLabel("Camada importada").selectOption("features");
  await expect(page.getByText(/Bloqueado ·/)).toBeVisible();
});

test("digitação, useState e validação dentro do roteiro", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /^Frontend/ }).click();
  await page.getByRole("button", { name: "Praticar nesta aula" }).click();
  const search = page.getByLabel("Buscar evidências");
  await search.fill("ab");
  const send = page.getByRole("button", { name: "Executar busca" });
  await expect(send).toBeDisabled();
  await search.fill("abc");
  await search.press("Enter");
  await expect(page.getByText("Busca enviada por “abc”")).toBeVisible();
  await page.goto("/guide?section=react-state&lesson=usestate");
  await page.getByRole("button", { name: "Praticar nesta aula" }).click();
  await page.getByRole("button", { name: "Cliquei 0 vezes" }).click();
  await expect(page.getByRole("button", { name: "Cliquei 1 vezes" })).toBeVisible();
  await page.goto("/forms");
  await page.getByRole("button", { name: "Salvar rascunho" }).click();
  await expect(page.getByLabel("Nome do agente")).toHaveAttribute("aria-invalid", "true");
});

test("backend local transmite o progresso, aprova e responde pelo socket", async ({ page }) => {
  await page.goto("/agents");
  await page.getByRole("button", { name: "Executar", exact: true }).first().click();
  await page.getByRole("button", { name: "Aprovar decisão" }).click();
  await expect(page.getByText("Aprovado após revisão humana")).toBeVisible();
  await page.goto("/socket");
  await page.getByRole("button", { name: "Enviar mensagem" }).click();
  await expect(page.getByText("Revisor recebeu: Revisar pedido 102")).toBeVisible();
  await page.getByRole("button", { name: "Desconectar" }).click();
  await page.getByRole("button", { name: "Reconectar" }).click();
  await expect(page.getByRole("button", { name: "Enviar mensagem" })).toBeEnabled();
});

test("áreas separam os menus e preservam links de estudo", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /^Inteligência artificial/ }).click();
  await expect(page.getByRole("heading", { name: "Inteligência artificial", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Hooks Lab" })).toHaveCount(0);
  await page.getByRole("link", { name: "← Áreas de estudo" }).click();
  await page.getByRole("link", { name: /^Frontend/ }).click();
  await expect(page.getByRole("link", { name: "Hooks Lab" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Trilha de inteligência artificial" })).toHaveCount(0);
  await page.goto("/?section=react-state&lesson=usestate");
  await expect(page).toHaveURL(/guide.*lesson=usestate/);
});
