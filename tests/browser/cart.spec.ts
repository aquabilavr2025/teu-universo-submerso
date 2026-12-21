import { expect, test } from "@playwright/test";

test("keeps the open cart in sync across tabs", async ({ context, page }) => {
  await context.route("https://docs.google.com/**", async route => {
    const sheet = new URL(route.request().url()).searchParams.get("sheet");
    await route.fulfill({
      status: 200, contentType: "text/csv",
      headers: { "access-control-allow-origin": "*" },
      body: sheet === "peixes"
        ? '"Imagem","Nome","Preço","Descrição","Stock","Product ID"\n"/placeholder.svg","Neon","2","Peixe","1","p-11111111-1111-4111-8111-111111111111"'
        : '"Imagem","Nome","Preço","Descrição","Stock","Product ID"',
    });
  });
  await page.goto("/peixes/1/neon");
  await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();
  const cart = page.getByRole("dialog");
  await expect(cart).toContainText("1 item");
  const other = await context.newPage();
  await other.goto("/peixes/1/neon");
  await other.getByRole("button", { name: "Adicionar ao carrinho" }).click();
  await expect(cart).toContainText("2 itens");
  await expect(cart).toContainText(/4,00\s*€/);
  await other.getByRole("button", { name: "Limpar Carrinho" }).click();
  await expect(page.getByText("O seu carrinho está vazio")).toBeVisible();
});
