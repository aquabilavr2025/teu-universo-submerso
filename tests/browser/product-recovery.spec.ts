import { expect, test } from "@playwright/test";

const header = '"Imagem","Nome","Preço","Descrição","Stock","Product ID"';
const product = `${header}
"/placeholder.svg","Neon","2","Peixe","1","p-11111111-1111-4111-8111-111111111111"`;
const headers = { "access-control-allow-origin": "*" };

test("retries after the catalog is unavailable", async ({ page }) => {
  let available = false;
  await page.route("https://docs.google.com/**", async route => {
    const sheet = new URL(route.request().url()).searchParams.get("sheet");
    await route.fulfill(available
      ? { status: 200, contentType: "text/csv", headers, body: sheet === "peixes" ? product : header }
      : { status: 503, headers, body: "Unavailable" });
  });
  await page.goto("/peixes/1/neon");
  await expect(page.getByRole("alert")).toContainText("Não foi possível confirmar");
  available = true;
  await page.getByRole("button", { name: "Tentar novamente" }).click();
  await expect(page.getByRole("heading", { name: "Neon" })).toBeVisible();
});

test("does not claim a product is missing when its sheet failed", async ({ page }) => {
  let available = false;
  await page.route("https://docs.google.com/**", async route => {
    const sheet = new URL(route.request().url()).searchParams.get("sheet");
    await route.fulfill(!available && sheet === "peixes"
      ? { status: 503, headers, body: "Unavailable" }
      : { status: 200, contentType: "text/csv", headers, body: sheet === "peixes" ? product : header });
  });
  await page.goto("/peixes/1/neon");
  await expect(page.getByRole("alert")).toBeVisible();
  available = true;
  await page.getByRole("button", { name: "Tentar novamente" }).click();
  await expect(page.getByRole("heading", { name: "Neon" })).toBeVisible();
});

test("shows not found when the catalog loaded successfully", async ({ page }) => {
  await page.route("https://docs.google.com/**", route =>
    route.fulfill({ status: 200, contentType: "text/csv", headers, body: header }));
  await page.goto("/peixes/1/neon");
  await expect(page.getByText("Produto não encontrado.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Tentar novamente" })).toHaveCount(0);
});
