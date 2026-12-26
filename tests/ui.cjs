const { chromium } = require("playwright-core"),
  fs = require("fs"),
  http = require("http"),
  path = require("path");
const serve = async (dir, port = 0) => {
  const srv = http.createServer((req, res) => {
    let file = path.join(dir, req.url.split("?")[0]);
    if (req.url.split("?")[0].endsWith("/"))
      file = path.join(file, "index.html");
    if (!file.startsWith(dir + path.sep) || !fs.existsSync(file)) {
      res.writeHead(404).end();
      return;
    }
    res.setHeader(
      "Content-Type",
      {
        ".js": "text/javascript",
        ".css": "text/css",
        ".html": "text/html",
        ".svg": "image/svg+xml",
        ".png": "image/png",
      }[path.extname(file)] || "application/octet-stream",
    );
    res.end(fs.readFileSync(file));
  });
  await new Promise((resolve) => srv.listen(port, "127.0.0.1", resolve));
  return "http://127.0.0.1:" + srv.address().port;
};
const launch = () =>
  chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    headless: true,
    args: ["--no-first-run", "--disable-background-networking"],
  });

const assert = require("node:assert/strict");
const { createMockUserToken } = require("@firebase/util");
(async () => {
  const url = await serve(path.resolve(".")),
    browser = await launch();
  const page = await browser.newPage({
    viewport: { width: 390, height: 820 },
    locale: "kk-KZ",
    colorScheme: "light",
  });
  page.setDefaultTimeout(5500);
  let uid = "owner",
    errors = [];
  page.on("pageerror", (e) => {
    errors.push(e);
    console.log("ERROR", e.message);
  });
  page.on("console", (m) => {
    if (["error", "warning"].includes(m.type()))
      console.log(m.text().slice(0, 180));
  });
  await page.route("**/*", async (r) => {
    const u = new URL(r.request().url());
    if (u.host === "www.gstatic.com")
      return r.fulfill({
        path: path.join(
          path.dirname(require.resolve("firebase/package.json")),
          path.basename(u.pathname),
        ),
        contentType: "text/javascript",
      });
    if (u.host === "firestore.googleapis.com") {
      const target =
        "http://127.0.0.1:8190" +
        u.pathname.replace("smart-nfc-astana", "demo-smart-nfc");
      const req = r.request(),
        body = req.postData()?.replaceAll("smart-nfc-astana", "demo-smart-nfc");
      const result = await fetch(target, {
        method: req.method(),
        body: body || undefined,
        headers: {
          "Content-Type": "application/json",
          ...(req.headers().authorization
            ? { Authorization: req.headers().authorization }
            : {}),
        },
      });
      const text = await result.text();
      if (!result.ok)
        console.log("REST fail", target, result.status, text.slice(0, 180));
      return r.fulfill({
        body: text,
        contentType: "application/json",
        status: result.status,
      });
    }
    if (u.hostname !== "127.0.0.1") {
      console.log("blocked", u.hostname);
      return r.abort();
    }
    if (u.pathname === "/app/db.js") {
      const src = fs
        .readFileSync("app/db.js", "utf8")
        .replace(
          "firebase.initializeApp(FIREBASE_CONFIG)",
          "firebase.initializeApp({...FIREBASE_CONFIG,projectId:'demo-smart-nfc'})",
        )
        .replace(
          /db\s*=\s*firebase.firestore\(\);/,
          `db=firebase.firestore();db.useEmulator('127.0.0.1',8190,{mockUserToken:{sub:'${uid}',user_id:'${uid}'}});const mock={uid:'${uid}',getIdToken:async()=>'${createMockUserToken({ sub: uid, user_id: uid }, "demo-smart-nfc")}'};firebase.auth().signInWithEmailAndPassword=async()=>({user:mock});Object.defineProperty(firebase.auth(),'currentUser',{get:()=>mock,configurable:true});`,
        );
      return r.fulfill({ body: src, contentType: "text/javascript" });
    }
    return r.continue();
  });
  const view = async (name) => {
    await page.waitForTimeout(270);
    await page.screenshot({ path: "test-results/" + name + ".png" });
  };
  const click = (k) =>
    page
      .locator('[data-act="' + k + '"]')
      .first()
      .click();
  const login = async () => {
    await page.goto(url + (uid === "admin" ? "/" : "/?owner=okadzaki"));
    await page.fill("[name=email]", "local@example.org");
    await page.fill("[name=password]", "testtest");
    await page.click("form button.primary");
    await page.waitForSelector(uid === "admin" ? ".clients" : ".edit");
  };
  const widths = [320, 360, 375, 390, 412, 430, 768, 1024, 1440, 1920];
  async function size(label) {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 800 });
      await page.waitForTimeout(70);
      const n = await page.evaluate(() => document.documentElement.scrollWidth);
      assert.ok(n <= width, label + " overflow at " + width);
    }
    await page.setViewportSize({ width: 390, height: 820 });
  }
  try {
    await login();
    console.log("logged in");
    await view("owner");
    await size("owner");
    await page.click("#sec-logo summary");
    await page.setInputFiles(
      "[data-file=logo]:not([capture])",
      "assets/icons/instagram.png",
    );
    await page.waitForSelector("#sec-logo img");
    await page.click("#sec-info summary");
    await page.fill("[data-field=name]", "Тест бет");
    await page.waitForTimeout(450);
    const pos = await page.evaluate(() => scrollY);
    await click("preview");
    await page
      .frameLocator(".preview iframe")
      .locator("#ui-name")
      .waitFor({ state: "attached" });
    await view("preview");
    assert.equal(
      await page
        .frameLocator(".preview iframe")
        .locator("#ui-name")
        .textContent(),
      "Тест",
    );
    console.log("inside", await page.evaluate(() => scrollY));
    await page.goBack({ timeout: 3000 }).catch(() => {});
    await page.waitForTimeout(300);
    assert.equal(await page.evaluate(() => scrollY), pos);
    console.log(
      "back",
      pos,
      await page.evaluate(() => [
        scrollY,
        document.querySelector("dialog")?.open,
        document.querySelector("#sec-info")?.open,
      ]),
    );
    if (await page.locator("dialog").count()) await click("close");
    assert.equal(await page.inputValue("[data-field=name]"), "Тест бет");
    await click("logout");
    await click("yes");
    await page.waitForSelector("#ui-name");
    console.log("unsaved", await page.textContent("#ui-name"));
    assert.equal(await page.textContent("#ui-name"), "OKADZAKI");
    uid = "admin";
    await login();
    await view("admin");
    await size("admin");
    await page.click("article summary");
    await click("stats");
    await click("yes");
    await page.waitForSelector(".badge");
    await page.waitForTimeout(400);
    await page.goto(url + "/?id=okadzaki");
    await page.click("#action-wifi-btn");
    await page.waitForTimeout(550);
    uid = "owner";
    await login();
    await click("stats");
    await page.waitForSelector(".counts b");
    await view("stats");
    assert.equal(await page.locator('[data-key="wifi"] b').textContent(), "1");
    await click("share");
    assert.equal(
      await page.locator('[data-key="wifi"] b').textContent(),
      "100%",
    );
    await click("amount");
    await click("1");
    await page.waitForSelector('[data-key="wifi"] b');
    assert.equal(await page.locator('[data-key="wifi"] b').textContent(), "1");
    await click("30");
    await page.waitForSelector('[data-key="wifi"] b');
    await size("stats");
    console.log("stats", await page.locator(".counts").innerText());
    await click("close");
    await page.click("#sec-design summary");
    await click("design:3");
    await view("design");
    await page.click("#sec-review summary");
    await page.fill('[data-field="gisColor"]', "#25468c");
    assert.equal(
      await page
        .locator(".gis-sample")
        .evaluate((el) => el.style.backgroundColor),
      "rgb(37, 70, 140)",
    );
    await click("gisGreen");
    assert.equal(await page.inputValue('[data-field="gisColor"]'), "#26b34b");
    await page
      .locator("#sec-review")
      .evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(350);
    await view("gis-color");
    await page.click('[data-swatch="#25468c"]');
    assert.equal(await page.inputValue('[data-field="gisColor"]'), "#25468c");
    await page.click("#sec-promo summary");
    await page.fill("[data-field=offer]", "–20%");
    await page.fill("[data-field=offerEnd]", "2030-12-31");
    await page.click("#sec-menu summary");
    await click("addCat");
    await page.fill('[data-field="cats.0.name"]', "Кофе");
    await page.click("#dish-0-0 summary");
    await page.fill('[data-field="cats.0.items.0.name"]', "Латте");
    await page.fill('[data-field="cats.0.items.0.price"]', "1200");
    await page.setInputFiles(
      "[data-file=menu]:not([capture])",
      "assets/icons/instagram.png",
    );
    await page.waitForSelector("[data-page]");
    await click("save");
    await page.waitForTimeout(1400);
    assert.equal(await page.innerText("#state"), "Сақталды");
    await view("save");
    await page.goto(url + "/?id=okadzaki");
    await page.waitForSelector(".hero");
    assert.equal(
      await page
        .locator('[data-act="review"]')
        .evaluate((el) => getComputedStyle(el).backgroundColor),
      "rgb(37, 70, 140)",
    );
    await view("modern");
    const wa = page.locator('a[data-event="wa"] img');
    assert.equal(await wa.getAttribute("src"), "./assets/icons/whatsapp.svg");
    assert.ok(await wa.evaluate((el) => el.complete && el.naturalWidth > 0));
    await page.evaluate(() => scrollTo(0, 160));
    await page.waitForTimeout(300);
    await page
      .locator(".social")
      .screenshot({ path: "test-results/social.png" });
    await size("modern");
    await click("wifi");
    await page.waitForSelector(".qr img");
    await click("close");
    await click("menu");
    await page.waitForSelector(".dish");
    await click("pages");
    await page.waitForSelector(".stage img:visible");
    await click("zoom");
    await page.keyboard.press("Escape");
    await page.waitForTimeout(250);
    await click("close");
    assert.equal(errors.length, 0);
    console.log("UI checks passed");
  } catch (e) {
    await view("fail");
    console.log((await page.innerText("body")).slice(0, 380));
    throw e;
  } finally {
    await browser.close();
  }
})()
  .then(() => process.exit())
  .catch((e) => {
    console.log(e);
    process.exit(1);
  });
