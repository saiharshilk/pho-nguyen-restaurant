import { chromium } from "playwright";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const p = await browser.newPage({ viewport: { width: 1280, height: 800 } });
p.on("pageerror", (e) => console.log(e.message));
p.on("response", (r) => {
  if (r.status() >= 400) console.log(r.status(), r.url());
});
await p.goto(process.argv[2]);
await p.waitForSelector(".hero canvas");
await p.waitForTimeout(1700);
console.log(
  await p.evaluate(() =>
    [...document.fonts]
      .filter((x) => x.status === "loaded")
      .map((x) => x.family),
  ),
  await p.locator("header a").evaluateAll((a) => a.map((x) => x.href)),
);
for (let n of [0.5, 0.99]) {
  await p
    .locator(".scroll")
    .evaluate(
      (e, n) => scrollTo(0, e.offsetTop + n * (e.offsetHeight - innerHeight)),
      n,
    );
  await p.waitForTimeout(1800);
  await p.screenshot({ path: "/tmp/s" + n + ".png" });
}
await browser.close();
