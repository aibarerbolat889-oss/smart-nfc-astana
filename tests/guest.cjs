const { chromium } = require("playwright-core"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const origin = "http://127.0.0.1:3234";
async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    headless: true,
  });
  try {
    for (const mode of process.argv.slice(2).length
      ? process.argv.slice(2)
      : ["classic", "preset"]) {
      const page = await browser.newPage({
        viewport: { width: 390, height: 620 },
        locale: "kk-KZ",
        colorScheme: "light",
        reducedMotion: "no-preference",
        hasTouch: true,
      });
      page.setDefaultTimeout(4500);
      const p = {
        type: "restaurant",
        theme: "light",
        accent: "#865835",
        name: "OKADZAKI",
        subtitle: "Мейрамхана",
        gisUrl: "https://2gis.kz/astana/firm/12345678",
        instagramUrl: "https://instagram.com/",
        tiktokUrl: "https://www.tiktok.com/",
        whatsapp: "77777777777",
        menuText: "Латте",
        wifiName: "Guest",
        address: "Астана",
        bonusText: "",
        ...(mode === "preset"
          ? { design: "Emerald Premium", gisColor: "#25468c" }
          : {}),
      };
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.route("**/*", (r) => {
        const u = new URL(r.request().url());
        if (u.hostname === "firestore.googleapis.com")
          return r.fulfill({
            json: {
              fields: Object.fromEntries(
                Object.entries(p).map(([k, v]) => [k, { stringValue: v }]),
              ),
            },
          });
        if (
          u.hostname === "2gis.kz" ||
          (u.origin === origin && u.pathname === "/before")
        )
          return r.fulfill({
            contentType: "text/html",
            body: "<h1>Test destination</h1>",
          });
        if (u.origin !== origin) return r.abort();
        const file = path.resolve(
          "." + (u.pathname === "/" ? "/index.html" : u.pathname),
        );
        return file.startsWith(process.cwd() + path.sep)
          ? r.fulfill({ path: file })
          : r.abort();
      });
      const card = origin + "/?id=okadzaki";
      await page.goto(origin + "/before");
      await page.goto(card);
      await page.waitForSelector(".fold-pin");
      await page.evaluate(() => scrollTo(0, 140));
      await page.waitForTimeout(250);
      const theme = page.locator("#public-theme-toggle-btn,[data-act=theme]");
      const icon = await theme.innerHTML();
      assert.ok(
        (await theme.boundingBox()).y >= 0 &&
          (await theme.boundingBox()).y < 40,
      );
      await theme.tap();
      await page.waitForTimeout(180);
      assert.notEqual(await theme.innerHTML(), icon);
      await theme.tap();
      await page.waitForTimeout(200);
      const strip = page.locator(".swipe-wrap");
      await strip.evaluate((el) => el.scrollIntoView({ block: "center" }));
      await page.waitForTimeout(300);
      const box = await strip.boundingBox();
      const cdp = await page.context().newCDPSession(page);
      const touch = (type, x) =>
        cdp.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: x
            ? [{ x: Math.round(x), y: Math.round(box.y + 40) }]
            : [],
        });
      const x = box.x + box.width - 36;
      await touch("touchStart", x);
      for (let i = 1; i <= 10; i++) await touch("touchMove", x - i * 24);
      const row = page.locator(".action-strip");
      assert.ok(
        await row.evaluate(
          (el) =>
            el.scrollLeft > 65 &&
            el.style.transform.startsWith("translate3d(-"),
        ),
      );
      await touch("touchEnd");
      await page.waitForTimeout(480);
      assert.ok(
        await row.evaluate((el) => !el.style.transform && el.scrollLeft > 65),
      );
      assert.ok(
        await row.evaluate(
          (el) =>
            el.querySelector('[data-act="contact"]').getBoundingClientRect()
              .right <=
            el.getBoundingClientRect().right + 1,
        ),
      );
      if (process.env.SNAP)
        await page.screenshot({ path: "test-results/swipe-" + mode + ".png" });
      await page.locator(".swipe-pages button").first().tap();
      await page.waitForTimeout(660);
      assert.ok(await row.evaluate((el) => el.scrollLeft < 2));
      assert.equal(page.url(), card);
      await page.evaluate(() => scrollTo(0, 120));
      await page.waitForTimeout(260);
      const review = page.locator("#gis-direct-link,[data-act=review]");
      const expected =
        mode === "preset" ? "rgb(37, 70, 140)" : "rgb(38, 179, 75)";
      assert.equal(
        await review.evaluate((el) => getComputedStyle(el).backgroundColor),
        expected,
      );
      await review.tap();
      const gis = page.locator("#ui-gis-btn,[data-act=gis]");
      await gis.waitFor();
      assert.equal(
        await gis.evaluate((el) => getComputedStyle(el).backgroundColor),
        expected,
      );
      await gis.tap();
      await page.waitForURL("https://2gis.kz/**");
      await page.goBack();
      await page.waitForSelector(".fold-pin");
      assert.equal(page.url(), card);
      assert.equal(
        await page.locator("dialog[open],#review-modal:not(.hidden)").count(),
        0,
      );
      await page.goBack();
      await page.waitForSelector(".nfc-back-hint:not(:empty)");
      assert.equal(page.url(), card);
      await page.goBack();
      await page.waitForURL(origin + "/before");
      assert.deepEqual(errors, []);
      console.log(
        mode,
        "theme, touch swipe, elastic edge, review color, return and two Back presses passed",
      );
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
