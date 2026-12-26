const { chromium } = require("playwright-core");
const path = require("node:path");
const assert = require("node:assert/strict");
const url = "http://127.0.0.1:3233";
async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    headless: true,
  });
  try {
    const page = await browser.newPage({
      locale: "kk-KZ",
      colorScheme: "light",
      reducedMotion: "no-preference",
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.setDefaultTimeout(4000);
    let p = {
      name: "OKADZAKI",
      type: "restaurant",
      subtitle: "Мейрамхана",
      accent: "#865835",
      theme: "light",
      menuText: "Латте",
      wifiName: "Guest",
      gisUrl: "https://2gis.kz/astana/firm/123",
      instagramUrl: "https://instagram.com/",
      tiktokUrl: "https://tiktok.com/",
      bonusText: "",
      whatsapp: "77777777777",
      address: "Астана",
    };
    await page.route("**/*", (route) => {
      const u = new URL(route.request().url());
      if (u.hostname === "firestore.googleapis.com")
        return route.fulfill({
          json: {
            fields: Object.fromEntries(
              Object.entries(p).map(([k, v]) => [k, { stringValue: v }]),
            ),
          },
        });
      if (u.origin !== url) return route.abort();
      const file = path.resolve(
        "." + (u.pathname === "/" ? "/index.html" : u.pathname),
      );
      if (!file.startsWith(process.cwd() + path.sep)) return route.abort();
      return route.fulfill({ path: file });
    });
    for (const type of process.argv.slice(2).length
      ? process.argv.slice(2)
      : ["classic", "long"]) {
      if (type === "long") {
        p.name =
          "ӨТЕҰЗЫНМЕКЕМЕАТАУЫ".repeat(3) +
          " Алматы қаласындағы отбасылық мейрамхана";
        p.subtitle =
          "Семейный ресторан с национальной кухней в центре города Астаны";
      }
      if (type === "preset") {
        p.design = "Emerald Premium";
        p.name = "OKADZAKI";
        p.subtitle = "Мейрамхана";
      }
      await page.setViewportSize({ width: 390, height: 840 });
      await page.goto(url + "/?id=sample");
      await page.waitForSelector(".fold-pin");
      for (const width of [
        320, 360, 375, 390, 412, 430, 768, 1024, 1440, 1920,
      ]) {
        await page.setViewportSize({ width, height: 840 });
        const checks = await page.evaluate(async (width) => {
          const issues = [];
          const tick = () =>
            new Promise((r) =>
              requestAnimationFrame(() => requestAnimationFrame(r)),
            );
          await tick();
          if (document.documentElement.scrollWidth > width)
            issues.push("page overflow");
          if (width >= 940) return issues;
          const boxes = new Map();
          for (const y of [
            0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 110, 90, 70,
            50, 30, 10, 0,
          ]) {
            scrollTo(0, y);
            await tick();
            const bounds = (s) =>
              document.querySelector(s).getBoundingClientRect();
            const logo = bounds(".fold-head>.relative,.seal"),
              title = bounds("#ui-name,.identity h1"),
              sub = bounds("#ui-subtitle,.identity p");
            const pts = [
              logo.x,
              logo.y,
              logo.width,
              title.x,
              title.y,
              sub.x,
              sub.y,
            ];
            if (
              boxes.has(y) &&
              boxes.get(y).some((n, i) => Math.abs(n - pts[i]) > 0.5)
            )
              issues.push("asymmetric " + y);
            boxes.set(y, pts);
            if (
              logo.top < 0 ||
              title.right > width + 1 ||
              sub.right > width + 1
            )
              issues.push("clipped " + y);
            if (logo.right > title.left + 1 && logo.bottom > title.top + 1)
              issues.push("overlap " + y);
            if (
              y === 120 &&
              width < 640 &&
              (Math.abs(logo.x - 18) > 1 ||
                Math.abs(logo.width - 44) > 1 ||
                Math.abs(title.x - logo.right - 12) > 1 ||
                Math.abs(sub.x - title.x) > 1)
            )
              issues.push("compact geometry " + pts);
          }
          return issues;
        }, width);
        if (checks.length) errors.push({ type, width, checks });
      }
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 390, height: 820 });
    await page.waitForTimeout(100);
    assert.equal(await page.locator(".fold-pin").count(), 0);
    assert.deepEqual(errors, []);
    console.log(
      "Scroll geometry, reverse trajectory, viewport and reduced motion checks passed.",
    );
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(JSON.stringify(e.actual) || e);
  process.exitCode = 1;
});
