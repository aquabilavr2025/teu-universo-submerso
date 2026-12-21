import { expect, test } from "@playwright/test";

test("shows the same stock status in the catalog, product page and search", async ({ page }) => {
  await page.route("https://docs.google.com/**", route => {
    const sheet = new URL(route.request().url()).searchParams.get("sheet");
    return route.fulfill({
      status: 200, contentType: "text/csv", headers: { "access-control-allow-origin": "*" },
      body: sheet === "peixes" ? `"Imagem","Nome","Preço","Descrição","Stock"
"/placeholder.svg","Neon","2","","1"
"/placeholder.svg","Betta","3","","0"
"/placeholder.svg","Tetra","4","","2"` : '"Imagem","Nome","Preço","Descrição","Stock"',
    });
  });
  await page.goto("/peixes");
  await expect(page.getByRole("link", { name: /Neon/ })).toContainText("Em Stock");
  await expect(page.getByRole("link", { name: /Betta/ })).toContainText("Sob Encomenda");
  await expect(page.getByRole("link", { name: /Tetra/ })).toContainText("Encomende para confirmar a disponibilidade");
  await page.getByRole("link", { name: /Tetra/ }).click();
  await expect(page.getByRole("heading", { name: "Tetra" })).toBeVisible();
  await expect(page.getByText("Encomende para confirmar a disponibilidade")).toBeVisible();
  const search = page.getByRole("button", { name: /Pesquisar produtos/ });
  await search.click();
  const dialog = page.getByRole("dialog");
  await dialog.getByPlaceholder("Pesquisar produtos...").fill("Betta");
  await expect(dialog.getByText("Sob Encomenda")).toBeVisible();
});
