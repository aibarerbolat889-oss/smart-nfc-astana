export const $ = (sel, root = document) => root.querySelector(sel);
export const all = (sel, root = document) => [...root.querySelectorAll(sel)];
export const app = $("#app");
export const safe = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export const str = (v) => (typeof v === "string" ? v : "");
export const read = (k) => {
  try {
    return localStorage.getItem(k);
  } catch {}
};
export const store = (k, v) => {
  try {
    localStorage.setItem(k, v);
  } catch {}
};
const key = "smart_nfc_user_lang_v1";
export let lang =
  [
    window.frameElement?.locale,
    read(key),
    navigator.language?.slice(0, 2),
    ...(navigator.languages || []).map((l) => l.slice(0, 2)),
  ].find((l) => ["kk", "ru", "en"].includes(l)) || "kk";
document.documentElement.lang = lang;
export const tr = (kk, ru, en) =>
  lang === "kk" ? kk : lang === "ru" ? ru : en;
export const languages = () =>
  `<select class="language" aria-label="${tr("Тіл", "Язык", "Language")}">${["kk", "ru", "en"].map((l, i) => `<option value="${l}" ${lang === l ? "selected" : ""}>${["ҚАЗ", "РУС", "ENG"][i]}</option>`).join("")}</select>`;
export function setLanguage(v) {
  lang = v;
  document.documentElement.lang = v;
  store(key, v);
}
const paths = {
  sun: "M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  share: "M12 15V3m-5 5 5-5 5 5M5 11H3v10h18V11h-2",
  theme: "M21 14A9 9 0 0 1 10 3a9 9 0 0 0 11 11Z",
  menu: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14M6 9l2 .2M6 13l2 .2",
  wifi: "M2 8q10-9 20 0M5 12q7-6 14 0M9 16q3-3 6 0M12 20v-.3",
  pin: "M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",
  time: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 5v2",
  close: "M6 6l12 12M18 6 6 18",
  next: "M9 5l7 7-7 7",
  back: "M15 5l-7 7 7 7",
  up: "M5 15l7-7 7 7",
  down: "M5 9l7 7 7-7",
  stats: "M4 4v16h17M9 15v-4m5 4V5m5 10V8",
  shop: "M5 12v9h14v-9M2 9l3-6h14l3 6q-2 5-6 1-4 4-8 0-4 4-6-1ZM9 21v-6h6v6",
  phone: "M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4Q5 23 3 4Z",
  contact: "M4 3h16v18H4zM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 17q4-6 8 0",
  paint:
    "M12 2A10 10 0 1 0 12 22q4 0 2-4t4-4c6 0 4-12-6-12M7 9v1m5-4v1m5 1v1M7 14v1",
  photo: "M3 4h18v16H3zM3 17l5-6 4 4 3-3 6 6M16 8v1",
  tag: "M3 3h9l10 10-9 9L3 12ZM8 8h.1",
  eye: "M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  star: "M12 2l3 6.5 7 .9-5 5 1.2 7L12 18l-6.2 3.4L7 14.4l-5-5 7-.9Z",
  check: "M4 12l5 5L20 6",
  link: "M10 14l4-4M7 12l-2 2a4 4 0 0 0 5 6l4-4M17 12l2-2a4 4 0 0 0-5-6l-4 4",
  drag: "M8 6v.1M16 6v.1M8 12v.1M16 12v.1M8 18v.1M16 18v.1",
};
export const icon = (k) =>
  `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
export const btn = (id, label, cls = "", ico = "") =>
  `<button type="button" data-act="${id}" class="${cls}">${ico ? icon(ico) : ""}${label}</button>`;
export const only = (id, name, label) =>
  `<button type="button" data-act="${id}" aria-label="${safe(label)}" title="${safe(label)}" class="only">${icon(name)}</button>`;
let timer;
export function toast(msg) {
  const el = $("#notice");
  ($("dialog[open]:last-of-type") || document.body).append(el);
  el.textContent = msg;
  clearTimeout(timer);
  timer = setTimeout(() => (el.textContent = ""), 3400);
}
export async function copy(v) {
  try {
    await navigator.clipboard.writeText(v);
    toast(tr("Көшірілді", "Скопировано", "Copied"));
    return true;
  } catch {
    prompt(tr("Қолмен көшіріңіз", "Скопируйте вручную", "Copy manually"), v);
    return false;
  }
}
export const cancel = () => tr("Бас тарту", "Отмена", "Cancel");
export const retry = () => tr("Қайталау", "Повторить", "Try again");
export const loading = () => tr("Жүктелуде…", "Загрузка…", "Loading…");
export const failed = () =>
  tr(
    "Байланыс пен кіру рұқсатын тексеріп, қайталаңыз.",
    "Проверьте соединение и доступ. Повторите попытку.",
    "Check your connection and access, then retry.",
  );
export const back = () => tr("Артқа", "Назад", "Back");
export const stack = [];
export function modal(title, body, cls = "") {
  const d = document.createElement("dialog");
  d.className = cls;
  d.setAttribute("aria-label", title);
  d.innerHTML = `<header class="row"><h2>${safe(title)}</h2>${only("close", "close", tr("Жабу", "Закрыть", "Close"))}</header><div class="inner">${body}</div>`;
  document.body.append(d);
  stack.push(d);
  $("[data-act=close]", d).onclick = () => d.close();
  d.addEventListener(
    "close",
    () => {
      stack.splice(stack.indexOf(d), 1);
      if ($("#notice", d)) document.body.append($("#notice", d));
      d.remove();
    },
    { once: true },
  );
  d.showModal();
  return d;
}
export function ask(title, action, danger = false) {
  return new Promise((resolve) => {
    const d = modal(
      title,
      `<div class="row">${btn("no", cancel())}${btn("yes", action, danger ? "danger" : "primary")}</div>`,
    );
    $("[data-act=no]", d).onclick = () => d.close();
    $("[data-act=yes]", d).onclick = () => d.close("yes");
    d.onclose = () => resolve(d.returnValue === "yes");
  });
}
export const astana = (now = Date.now()) =>
  new Date(now + 18000000).toISOString();
export function activeHours(start, end, now = Date.now()) {
  const h = astana(now).slice(11, 16);
  return start < end ? h >= start && h < end : h >= start || h < end;
}
export const themes = [
  ["Luxury Black", "#242328", "dark", 0],
  ["Minimal White", "#566073", "light", 1],
  ["Midnight Blue", "#1a367c", "dark", 2],
  ["Emerald Premium", "#166451", "light", 0],
  ["Champagne Gold", "#906320", "light", 3],
  ["Modern Graphite", "#484c53", "dark", 1],
  ["Soft Beige", "#996848", "light", 0],
  ["Ocean Blue", "#00668a", "light", 2],
  ["Wild Plum", "#763558", "dark", 3],
  ["Terracotta", "#ab4733", "light", 1],
  ["Iris", "#674eb1", "light", 2],
  ["Pine", "#145142", "dark", 3],
];
export const sections = [
  "promo",
  "review",
  "services",
  "social",
  "info",
  "gallery",
];
export const orderOf = (o) => [
  ...new Set([
    ...(Array.isArray(o) ? o.filter((v) => sections.includes(v)) : []),
    ...sections,
  ]),
];
export const labels = () => ({
  promo: tr("Акциялар", "Акции", "Offers"),
  review: tr("Пікірлер", "Отзывы", "Reviews"),
  services: tr("Мәзір және Wi-Fi", "Меню и Wi-Fi", "Menu and Wi-Fi"),
  social: tr("Байланыс", "Контакты", "Contacts"),
  info: tr("Мекенжай және уақыт", "Адрес и часы", "Location and hours"),
  gallery: tr("Фотогалерея", "Фотогалерея", "Photos"),
});
export const nameMenu = (type) =>
  ({
    restaurant: tr("Мәзір", "Меню", "Menu"),
    hotel: tr("Бөлмелер", "Номера", "Rooms"),
    retail: tr("Каталог", "Каталог", "Catalog"),
  })[type] ||
  tr("Қызметтер мен бағалар", "Услуги и цены", "Services and prices");
export const project = "smart-nfc-astana",
  base = `projects/${project}/databases/(default)/documents`,
  api = "https://firestore.googleapis.com/v1/" + base;
export const validId = (s) => typeof s === "string" && /^[\w-]+$/.test(s);
export function link(id, owner = false) {
  const u = new URL(location.href);
  u.search = u.hash = "";
  if (u.hostname.endsWith(".pages.dev")) u.pathname = owner ? "/" : "/" + id;
  if (owner || !u.hostname.endsWith(".pages.dev"))
    u.searchParams.set(owner ? "owner" : "id", id);
  return u.href;
}
export const events = () => ({
  view: tr("Бетті ашу", "Открытия страницы", "Page views"),
  menu: tr("Мәзірді ашу", "Открытия меню", "Menu opens"),
  wifi: "Wi-Fi",
  gis: "2GIS",
  wa: "WhatsApp",
  ig: "Instagram",
  tt: "TikTok",
  call: tr("Қоңырау батырмасы", "Кнопка звонка", "Call button"),
});
export function track(id, event) {
  if (!validId(id) || !Object.hasOwn(events(), event)) return;
  const uuid = crypto.randomUUID?.().replaceAll("-", "");
  if (!uuid) return;
  const name = base + "/businesses/" + id + "/metrics/" + uuid;
  fetch(api + ":commit", {
    method: "POST",
    credentials: "omit",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      writes: [
        {
          transform: {
            document: name,
            fieldTransforms: [
              { fieldPath: event, setToServerValue: "REQUEST_TIME" },
            ],
          },
          currentDocument: { exists: false },
        },
      ],
    }),
  }).catch(() => {});
}
