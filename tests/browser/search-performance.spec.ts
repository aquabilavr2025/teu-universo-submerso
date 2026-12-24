import { expect, test } from "@playwright/test";

const header = '"Imagem","Nome","Preço","Descrição","Stock","Product ID"';
const fish = `${header}
"/placeholder.svg","Neon","2","Peixe","1","p-11111111-1111-4111-8111-111111111111"`;
const headers = { "access-control-allow-origin": "*" };

test("loads the global catalog only when search opens", async ({ page }, testInfo) => {
  const sheets = new Set<string>();
  await page.route("https://docs.google.com/**", route => {
    const sheet = new URL(route.request().url()).searchParams.get("sheet") ?? "";
    sheets.add(sheet);
    return route.fulfill({ status: 200, contentType: "text/csv", headers, body: sheet === "peixes" ? fish : header });
  });
  await page.goto("/peixes");
  await expect(page.getByRole("link", { name: /Neon/ })).toBeVisible();
  await page.waitForLoadState("networkidle");
  expect([...sheets].filter(sheet => sheet !== "Fotos Página Inicial")).toEqual(["peixes"]);
  await page.getByRole("button", { name: /Pesquisar produtos/ }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByPlaceholder("Pesquisar produtos...").fill("Neon");
  await expect(dialog.getByText("Neon", { exact: true }).first()).toBeVisible();
  expect(sheets.size).toBeGreaterThan(1);
  const add = dialog.getByRole("button", { name: "Adicionar Neon ao carrinho" });
  if (testInfo.project.use.hasTouch) await add.tap();
  else await add.click();
  await expect(page.getByRole("dialog", { name: "Carrinho" })).toContainText("Neon");
});

test("shows partial results with a retry when a category fails", async ({ page }) => {
  let available = false;
  await page.route("https://docs.google.com/**", route => {
    const sheet = new URL(route.request().url()).searchParams.get("sheet");
    if (sheet === "Filtragem" && !available) return route.fulfill({ status: 503, headers, body: "Unavailable" });
    return route.fulfill({ status: 200, contentType: "text/csv", headers, body: sheet === "peixes" ? fish : header });
  });
  await page.goto("/peixes");
  await page.getByRole("button", { name: /Pesquisar produtos/ }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByPlaceholder("Pesquisar produtos...").fill("Neon");
  await expect(dialog.getByRole("alert")).toContainText("resultados podem estar incompletos");
  await expect(dialog.getByText("Neon", { exact: true }).first()).toBeVisible();
  available = true;
  await dialog.getByRole("button", { name: "Tentar novamente" }).click();
  await expect(dialog.getByRole("alert")).toHaveCount(0);
});

test("retries search when all categories fail", async ({ page }) => {
  let available = false;
  await page.route("https://docs.google.com/**", route => {
    const sheet = new URL(route.request().url()).searchParams.get("sheet");
    return route.fulfill(available
      ? { status: 200, contentType: "text/csv", headers, body: sheet === "peixes" ? fish : header }
      : { status: 503, headers, body: "Unavailable" });
  });
  await page.goto("/");
  await page.getByRole("button", { name: /Pesquisar produtos/ }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("alert")).toContainText("Não foi possível carregar a pesquisa");
  available = true;
  await dialog.getByRole("button", { name: "Tentar novamente" }).click();
  await dialog.getByPlaceholder("Pesquisar produtos...").fill("Neon");
  await expect(dialog.getByText("Neon", { exact: true }).first()).toBeVisible();
});
