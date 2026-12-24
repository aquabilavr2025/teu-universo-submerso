import { chromium, devices } from "@playwright/test";
const id = "p-11111111-1111-4111-8111-111111111111";
const header = '"Imagem","Nome","Preço","Descrição","Stock","Product ID"';
(async () => {
  const browser = await chromium.launch({ headless: true });
  for (const [label, port] of [["before", Number(process.env.BEFORE_PORT ?? 4181)], ["after", Number(process.env.AFTER_PORT ?? 4182)]]) {
    for (const [device, delay] of [["desktop", 150], ["phone", 600]]) {
      const context = await browser.newContext(device === "phone" ? devices["Pixel 5"] : {viewport: {width: 1440, height: 900}});
      let price = 2, requests = 0;
      await context.route("https://docs.google.com/**", async route => {
        requests++;
        const sheet = new URL(route.request().url()).searchParams.get("sheet");
        await new Promise(resolve => setTimeout(resolve, delay));
        await route.fulfill({ contentType: "text/csv", headers: {"access-control-allow-origin": "*"},
          body: sheet === "peixes" ? `${header}\n"/placeholder.svg","Neon","${price}","Peixe","1","${id}"` : header });
      });
      const page = await context.newPage();
      const base = `http://127.0.0.1:${port}`;
      let start = Date.now();
      await page.goto(base + "/");
      await page.locator("main h1").first().waitFor();
      console.log(JSON.stringify({label, device, page:"home", ms:Date.now()-start}));
      await context.clearCookies();
      await page.evaluate(() => localStorage.clear());
      start = Date.now(); requests = 0;
      await page.goto(base + "/peixes/" + id + "/neon");
      await page.getByRole("heading", {name:"Neon"}).waitFor();
      console.log(JSON.stringify({label, device, page:"product", ms:Date.now()-start, sheetRequests:requests}));
      await page.getByRole("button", {name:"Adicionar ao carrinho"}).click();
      const cart = page.getByRole("dialog");
      await cart.waitFor();
      if (label === "after") {
        price = 3;
        await cart.getByRole("button", {name:"Verificar encomenda"}).click();
        await cart.getByRole("status").waitFor();
      }
      await page.waitForTimeout(2300);
      await cart.screenshot({path: `docs/evidence/smart-loading/${label}-${device}.png`});
      await context.close();
    }
  }
  await browser.close();
})().catch(err => {console.error(err); process.exitCode = 1;});
