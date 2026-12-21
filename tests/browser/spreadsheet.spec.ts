import { expect, test } from "@playwright/test";

test("keeps a headerless first product in the category and product page", async ({ page }) => {
  await page.route("https://docs.google.com/**", route => {
    const sheet = new URL(route.request().url()).searchParams.get("sheet");
    return route.fulfill({
      status: 200, contentType: "text/csv", headers: { "access-control-allow-origin": "*" },
      body: sheet === "peixes" ? '"/placeholder.svg?image=neon","Neon","2","Linha 1<br>Linha 2","1"' : "",
    });
  });
  await page.goto("/peixes");
  await page.getByRole("link", { name: /Neon/ }).click();
  await expect(page.getByRole("heading", { name: "Neon" })).toBeVisible();
  await page.getByRole("button", { name: "Descrição" }).click();
  await expect(page.getByText("Linha 1", { exact: true })).toBeVisible();
  await expect(page.getByText("Linha 2", { exact: true })).toBeVisible();
});
