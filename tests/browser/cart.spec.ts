import { expect, test } from "@playwright/test";

test.beforeEach(async ({ context }) => {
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
});

test("keeps the open cart in sync across tabs", async ({ context, page }) => {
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

test("cart controls have names and large touch targets", async ({ page }, testInfo) => {
  const press = async (button: ReturnType<typeof page.getByRole>) => {
    if (testInfo.project.use.hasTouch) await button.tap();
    else await button.click();
  };
  await page.goto("/peixes/1/neon");
  await press(page.getByRole("button", { name: "Adicionar ao carrinho" }));
  const cart = page.getByRole("dialog");
  const decrease = cart.getByRole("button", { name: "Diminuir quantidade de Neon" });
  const increase = cart.getByRole("button", { name: "Aumentar quantidade de Neon" });
  const remove = cart.getByRole("button", { name: "Remover Neon" });
  for (const button of [decrease, increase, remove]) {
    const box = await button.boundingBox();
    // Transforms can produce fractional pixel measurements during the opening animation.
    expect(box?.width).toBeGreaterThanOrEqual(43.9);
    expect(box?.height).toBeGreaterThanOrEqual(43.9);
  }
  await press(increase);
  await expect(cart).toContainText("2 itens");
  await press(decrease);
  await expect(cart).toContainText("1 item");
  await press(remove);
  await expect(cart).toContainText("O seu carrinho está vazio");
  await press(cart.getByRole("button", { name: "Close" }));
  await press(page.getByRole("button", { name: "Abrir carrinho" }));
  await expect(cart).toBeVisible();
});
