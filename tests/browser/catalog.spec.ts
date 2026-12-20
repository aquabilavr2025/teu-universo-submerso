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
  await expect(page.getByRole("dialog")).toContainText("2.00€");
});
