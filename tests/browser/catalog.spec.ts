import { expect, test } from "@playwright/test";

test("opens a product and adds it to the cart", async ({ page }) => {
  await page.route("https://docs.google.com/**", async route => {
    await route.fulfill({
      status: 200,
      contentType: "text/csv",
      headers: { "access-control-allow-origin": "*" },
      body: '"Imagem","Nome","Preço","Descrição","Stock"\n"/placeholder.svg","Neon","2","Peixe tropical","1"',
    });
  });
  await page.goto("/peixes/1/neon");
  await expect(page.getByRole("heading", { name: "Neon" })).toBeVisible();
  await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();
  await expect(page.getByRole("dialog")).toContainText("Neon");
  await expect(page.getByRole("dialog")).toContainText(/2,00\s*€/);
});

test("redirects an old row link to the permanent product ID", async ({ page }) => {
  const id = "p-11111111-1111-4111-8111-111111111111";
  await page.route("https://docs.google.com/**", async route => {
    await route.fulfill({
      status: 200,
      contentType: "text/csv",
      headers: { "access-control-allow-origin": "*" },
      body: `"Imagem","Nome","Preço","Descrição","Stock","Product ID"
"/placeholder.svg","Betta","3","Peixe","1","p-22222222-2222-4222-8222-222222222222"
"/placeholder.svg","Neon","2","Peixe","1","${id}"`,
    });
  });
  await page.goto("/peixes/1/neon");
  await expect(page.getByRole("heading", { name: "Neon" })).toBeVisible();
  await expect(page).toHaveURL(`/peixes/${id}/neon`);
});

test("redirects a permanent link after a category change", async ({ page }) => {
  const id = "p-11111111-1111-4111-8111-111111111111";
  await page.route("https://docs.google.com/**", async route => {
    const sheet = new URL(route.request().url()).searchParams.get("sheet");
    await route.fulfill({
      status: 200,
      contentType: "text/csv",
      headers: { "access-control-allow-origin": "*" },
      body: sheet === "Filtragem"
        ? `"Imagem","Nome","Preço","Descrição","Stock","Product ID"
"/placeholder.svg","Filtro","20","Filtro externo","1","${id}"`
        : '"Imagem","Nome","Preço","Descrição","Stock","Product ID"',
    });
  });
  await page.goto(`/peixes/${id}/filtro`);
  await expect(page.getByRole("heading", { name: "Filtro" })).toBeVisible();
  await expect(page).toHaveURL(`/filtragem/${id}/filtro`);
});

test("requests a quote without an incomplete total for an unknown price", async ({ page }) => {
  await page.route("https://docs.google.com/**", async route => {
    const sheet = new URL(route.request().url()).searchParams.get("sheet");
    await route.fulfill({
      status: 200, contentType: "text/csv",
      headers: { "access-control-allow-origin": "*" },
      body: sheet === "peixes"
        ? `"Imagem","Nome","Preço","Descrição","Stock","Product ID"
"/placeholder.svg","Neon","","Peixe","1","p-11111111-1111-4111-8111-111111111111"`
        : '"Imagem","Nome","Preço","Descrição","Stock","Product ID"',
    });
  });
  await page.addInitScript(() => {
    window.open = (url) => {
      document.documentElement.dataset.quoteUrl = String(url);
      return null;
    };
  });
  await page.goto("/peixes/1/neon");
  await expect(page.getByText("Preço sob consulta")).toBeVisible();
  await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("A confirmar");
  await dialog.getByRole("button", { name: "Verificar encomenda" }).click();
  await dialog.getByRole("button", { name: "Confirmar pedido de orçamento" }).click();
  const url = await page.locator("html").getAttribute("data-quote-url");
  const message = new URL(url!).searchParams.get("text")!;
  expect(message).toContain("Preço sob consulta");
  expect(message).not.toContain("Total:");
});
