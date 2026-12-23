import { expect, test } from "@playwright/test";

test("plant subcategory links still open products and add them to the cart", async ({ page }) => {
  await page.route("https://docs.google.com/**", route => {
    const sheet = new URL(route.request().url()).searchParams.get("sheet");
    const header = '"Imagem","Nome","Preço","Descrição","Stock","Product ID"';
    const body = sheet === "Plantas in Vitro"
      ? `${header}\n"/placeholder.svg","Anubias","5","Planta aquática","1","p-11111111-1111-4111-8111-111111111111"`
      : header;
    return route.fulfill({
      status: 200, contentType: "text/csv", headers: { "access-control-allow-origin": "*" }, body,
    });
  });
  await page.goto("/plantas");
  await page.getByRole("link", { name: /Plantas In Vitro/ }).click();
  await expect(page).toHaveURL("/plantas/in-vitro");
  await page.getByRole("link", { name: /Anubias/ }).click();
  await expect(page.getByRole("heading", { name: "Anubias" })).toBeVisible();
  await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();
  await expect(page.getByRole("dialog", { name: "Carrinho" })).toContainText("Anubias");
});
