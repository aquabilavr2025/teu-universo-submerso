import { expect, test } from "@playwright/test";

test("compares the five local design concepts", async ({ page }) => {
  await page.goto("/docs/prototypes/frontend-review/index.html");
  const concept = page.getByLabel("Conceito");
  for (const value of ["1", "2", "3", "4", "5"]) {
    await concept.selectOption(value);
    await expect(page.locator("body")).toHaveAttribute("data-concept", value);
    await expect(page.getByRole("heading", { name: "O teu universo submerso" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Categorias" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Seleção de produtos" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Explorar Peixes" })).toHaveAttribute("href", "/peixes");
    await expect(page.getByRole("link", { name: "Ver Plantas" })).toHaveAttribute("href", "/plantas");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
});

test("opens and closes the navigation menu", async ({ page, isMobile }) => {
  await page.goto("/docs/prototypes/frontend-review/index.html?concept=1");
  const menu = page.locator(isMobile ? ".mobile-menu" : ".navlinks details");
  await menu.locator("summary").click();
  await expect(menu).toHaveAttribute("open", "");
  await menu.getByRole("link").first().click();
  await expect(menu).not.toHaveAttribute("open", "");
});
