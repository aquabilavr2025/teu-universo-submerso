import { expect, test } from "@playwright/test";

const header = '"Imagem","Nome","Preço","Descrição","Stock","Product ID"';
const id = "p-11111111-1111-4111-8111-111111111111";
const fish = (price: number, stock = 1) => `${header}
"/placeholder.svg","Neon","${price}","Peixe","${stock}","${id}"`;
const headers = { "access-control-allow-origin": "*" };

test("loads a product from its own sheet and restores it on reload", async ({ page }) => {
  const sheets: string[] = [];
  await page.route("https://docs.google.com/**", route => {
    const sheet = new URL(route.request().url()).searchParams.get("sheet") ?? "";
    sheets.push(sheet);
    return route.fulfill({ contentType: "text/csv", headers, body: sheet === "peixes" ? fish(2) : header });
  });
  await page.goto(`/peixes/${id}/neon`);
  await expect(page.getByRole("heading", { name: "Neon" })).toBeVisible();
  expect(sheets.filter(sheet => sheet !== "Fotos Página Inicial")).toEqual(["peixes"]);
  await page.route("https://docs.google.com/**", route => route.fulfill({ status: 503, headers }));
  await page.reload();
  await expect(page.getByRole("heading", { name: "Neon" })).toBeVisible();
});

test("checks changed prices before opening WhatsApp and offers a quote on failure", async ({ page }) => {
  let price = 2;
  let available = true;
  await page.route("https://docs.google.com/**", route => {
    const sheet = new URL(route.request().url()).searchParams.get("sheet");
    return route.fulfill(available
      ? { contentType: "text/csv", headers, body: sheet === "peixes" ? fish(price) : header }
      : { status: 503, headers });
  });
  await page.goto(`/peixes/${id}/neon`);
  await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();
  price = 3;
  const cart = page.getByRole("dialog");
  await cart.getByRole("button", { name: "Verificar encomenda" }).click();
  await expect(cart.getByRole("status")).toContainText("atualizados");
  await expect(cart).toContainText(/3,00\s*€/);
  await expect(cart.getByRole("button", { name: "Confirmar encomenda via WhatsApp" })).toBeVisible();
  // Reopen the cart after a quantity change to require another validation.
  await cart.getByRole("button", { name: "Aumentar quantidade de Neon" }).click();
  available = false;
  await cart.getByRole("button", { name: "Verificar encomenda" }).click();
  await expect(cart.getByRole("alert")).toContainText("Não foi possível confirmar");
  await expect(cart.getByRole("button", { name: "Pedir orçamento via WhatsApp" })).toBeVisible();
});
