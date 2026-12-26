import { render, css } from "./render.js";
import { app, api, tr, validId, retry, failed, btn, track } from "./core.js";
const q = new URLSearchParams(location.search),
  path = location.hostname.endsWith(".pages.dev")
    ? location.pathname.match(/^\/([\w-]+)\/?$/)?.[1]
    : null;
const guest =
  q.has("id") ||
  q.has("cfg") ||
  q.get("demo") === "1" ||
  (path && !q.has("owner"));
const id = (q.get("id") ?? path ?? "").toLowerCase();
function decode(f) {
  if (f.mapValue) return fields(f.mapValue.fields);
  if (f.arrayValue) return (f.arrayValue.values || []).map(decode);
  if ("integerValue" in f) return Number(f.integerValue);
  return f.stringValue ?? f.booleanValue ?? f.doubleValue ?? null;
}
const fields = (v = {}) =>
  Object.fromEntries(Object.entries(v).map(([k, f]) => [k, decode(f)]));
async function profile() {
  if (!q.has("id") && q.has("cfg"))
    return (await import("../js/state.js")).decodeBase64ToConfig(q.get("cfg"));
  if (!q.has("id") && q.get("demo") === "1")
    return (await import("../showcase.js")).demo().data;
  if (!validId(id)) throw Error("404");
  const abort = new AbortController(),
    timer = setTimeout(() => abort.abort(), 12000);
  try {
    const r = await fetch(api + "/businesses/" + id, {
      credentials: "omit",
      cache: "no-store",
      signal: abort.signal,
    });
    if (!r.ok) throw Error(String(r.status));
    const data = fields((await r.json()).fields);
    if (data.sitePaused) throw Error("403");
    return data;
  } finally {
    clearTimeout(timer);
  }
}
async function run() {
  if (!guest) {
    await css("style");
    document.head.insertAdjacentHTML(
      "beforeend",
      '<meta name="robots" content="noindex">',
    );
    return (await import("./cabinet.js")).login(
      q.has("owner") ? (q.get("owner") || "").toLowerCase() : null,
    );
  }
  const data = await profile();
  const demo = !!data.demoPages && !id;
  document.title = (data.name || "Smart NFC") + " · Astana";
  await render(data, id, demo);
  if (data.statsEnabled === true && id) track(id, "view");
  if (id)
    window.addEventListener("pageshow", (e) => {
      if (!e.persisted) return;
      profile()
        .then((fresh) => {
          if (JSON.stringify(fresh) !== JSON.stringify(data)) location.reload();
        })
        .catch((err) => {
          if (["403", "404"].includes(err.message)) location.reload();
        });
    });
}
run().catch(async (e) => {
  await css("style").catch(() => {});
  const msg =
    e.message === "403"
      ? tr(
          "Мекеме беті уақытша жабық",
          "Страница временно недоступна",
          "Page temporarily unavailable",
        )
      : e.message === "404"
        ? tr(
            "Мекеме табылмады. NFC сілтемесін тексеріңіз.",
            "Заведение не найдено. Проверьте ссылку NFC.",
            "Business not found. Check the NFC link.",
          )
        : failed();
  app.innerHTML = `<section class="login panel"><img src="./assets/mark.svg" width="48" alt="Smart NFC"><h1>${msg}</h1>${btn("reload", retry(), "primary")}</section>`;
  app.querySelector("button").onclick = () => location.reload();
});
