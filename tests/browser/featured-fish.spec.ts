import { expect, test } from "@playwright/test";

test("distinguishes empty featured fish from a failed request and retries", async ({ page }) => {
  let state: "empty" | "error" | "loaded" = "empty";
  await page.route("https://docs.google.com/**", route => {
    const sheet = new URL(route.request().url()).searchParams.get("sheet");
    const headers = { "access-control-allow-origin": "*" };
    if (sheet === "peixes" && state === "error") return route.fulfill({ status: 503, headers });
    const body = sheet === "peixes" && state === "loaded"
      ? '"Imagem","Nome","Preço","Descrição","Stock","Product ID"\n"/placeholder.svg","Neon","2","Peixe","1","p-11111111-1111-4111-8111-111111111111"'
      : '"Imagem","Nome","Preço","Descrição","Stock","Product ID"';
    return route.fulfill({ status: 200, contentType: "text/csv", headers, body });
  });
  await page.goto("/");
  await expect(page.getByText("Não há peixes em destaque de momento.")).toBeVisible();
  await page.evaluate(() => localStorage.removeItem("aquabila-catalog-cache-v1"));
  state = "error";
  await page.reload();
  await expect(page.getByText("Não foi possível carregar os peixes em destaque.")).toBeVisible();
  state = "loaded";
  await page.getByRole("button", { name: "Tentar novamente" }).click();
  await expect(page.getByRole("link", { name: /Neon/ }).first()).toBeVisible();
});
