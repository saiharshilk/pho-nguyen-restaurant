import { chromium } from "playwright";
import fs from "node:fs";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const p = await browser.newPage({ viewport: { width: 1440, height: 920 } });
p.on("pageerror", (e) => console.log(e.message));
p.on("console", (m) => {
  if (m.type() === "error") console.log(m.text().slice(0, 300));
});
let url = process.argv[2] || "http://localhost:5173/pho-nguyen-restaurant/";
await p.goto(url);
p.setDefaultTimeout(10000);
let wait = (ms) => p.waitForTimeout(ms);
await p.waitForSelector(".hero canvas");
await wait(2100);
await p.screenshot({ path: "/tmp/hero.png" });
for (let i = 0; i < 4; i++) {
  if (i === 1) await p.locator(".pair.dark").first().scrollIntoViewIfNeeded();
  if (i) await p.getByLabel("Next", { exact: true }).click();
  let canvas = p.locator(i ? ".pair.dark canvas" : ".hero canvas").first();
  await wait(1400);
  let data = await canvas.evaluate((c) => c.toDataURL("image/webp", 0.94));
  console.log(i, data.length);
  if (!process.argv[2])
    fs.writeFileSync(
      "public/" + i + ".webp",
      Buffer.from(data.split(",")[1], "base64"),
    );
}
await p.goto(url + "#/menu");
await p.locator(".row").first().click();
await p.waitForSelector("dialog canvas");
await p.keyboard.press("Escape");
await p.goto(url + "#/visit");
await p.waitForSelector("iframe");
await p.goto(url + "#/help");
await p.reload();
await p.locator("input").fill("delivery");
await p.locator("summary").first().click();
await p.locator("header button").first().click();
await p.setViewportSize({ width: 390, height: 844 });
await p.locator(".hamb").click();
await p.locator("nav a").first().click();
await p.locator("header button").first().click();
await wait(1800);
await p.screenshot({ path: "/tmp/mobile.png" });
console.log("overflow", await p.evaluate(() => document.body.scrollWidth));
await browser.close();
