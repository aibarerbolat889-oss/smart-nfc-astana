import { picker, bindPicker } from "./gis-picker.js";
import { gisColor } from "./gis-color.js";
import {
  app,
  $,
  all,
  btn,
  only,
  icon,
  tr,
  lang,
  back,
  modal,
  ask,
  toast,
  safe as esc,
  failed,
  loading,
  orderOf,
  labels,
  nameMenu,
  themes,
  astana,
  cancel,
  str,
  validId,
} from "./core.js";
import { packImages, unpackImages, AUTO, palette } from "../brand.js";
import {
  webUrl,
  tiktokLink,
  whatsappNumber,
  get2GisReviewLinks,
} from "../js/links.js";
import { menuCatalog } from "../js/menu.js";
import { compress, resolveImage, pageId } from "./media.js";
import { qr } from "./cabinet.js";
import * as db from "./db.js";
const types = () => ({
  restaurant: tr("Мейрамхана / Кафе", "Ресторан / Кафе", "Restaurant / Café"),
  detailing: tr("Автожуу", "Автомойка", "Car wash"),
  hotel: tr("Қонақүй", "Отель", "Hotel"),
  beauty: tr("Сұлулық салоны", "Салон красоты", "Beauty salon"),
  retail: tr("Дүкен", "Магазин", "Store"),
  fitness: tr("Фитнес", "Фитнес", "Fitness"),
  clinic: tr("Клиника", "Клиника", "Clinic"),
  universal: tr("Басқа", "Другое", "Other"),
});
const saveLabel = () => tr("Сақтау", "Сохранить", "Save");
const remove = () => tr("Алып тастау", "Убрать", "Remove");
const category = () => tr("Санат", "Категория", "Category");
const title = () => tr("Атауы", "Название", "Name");
const fields = [
  "name",
  "subtitle",
  "address",
  "businessHours",
  "infoNote",
  "phone",
  "whatsapp",
  "gisUrl",
  "menuText",
  "menuUrl",
  "wifiName",
  "wifiPass",
  "bonusText",
  "instagramUrl",
  "tiktokUrl",
  "offer",
  "offerStart",
  "offerEnd",
];
const blockNames = () => ({
  Rating: tr("Бағалау", "Оценка", "Rating"),
  Bonus: tr("Бонус", "Бонус", "Bonus"),
  Menu: nameMenu("restaurant"),
  Wifi: "Wi-Fi",
  Instagram: "Instagram",
  TikTok: "TikTok",
  Whatsapp: "WhatsApp",
  Phone: tr("Телефон", "Телефон", "Phone"),
  Info: labels().info,
  Promo: labels().promo,
  Gallery: labels().gallery,
});
function draft(p, uid) {
  const blocks = Object.fromEntries(
    Object.keys(blockNames()).map((k) => [
      "show" + k,
      p.blocks?.["show" + k] !== false,
    ]),
  );
  return {
    ...Object.fromEntries(fields.map((k) => [k, str(p[k])])),
    ...unpackImages(p.logo),
    uid,
    blocks,
    type: Object.hasOwn(types(), p.type) ? p.type : "universal",
    theme: p.theme === "dark" ? "dark" : "light",
    accent: p.accent || AUTO,
    gisColor: gisColor(p.gisColor),
    design: p.design || "",
    order: orderOf(p.order),
    photos: Array.isArray(p.photos) ? [...p.photos] : [],
    menuImages: Array.isArray(p.menuImages) ? [...p.menuImages] : [],
    cats: menuCatalog(p.menuCatalog),
    rawCatalog: p.menuCatalog || "",
  };
}
function profile(d) {
  const { uid, cats, cover, rawCatalog, ...p } = d;
  p.logo = packImages(p.logo, cover);
  p.menuCatalog = cats.length
    ? JSON.stringify(
        cats.map((c) => ({
          ...c,
          items: c.items.map((i) => ({ ...i, price: Number(i.price) })),
        })),
      )
    : "";
  p.photos = d.photos.filter(Boolean);
  return p;
}
const section = (id, ico, label, body) =>
  `<details id="sec-${id}" class="section" name="sections"><summary>${icon(ico)}${label}</summary><div class="stack">${body}</div></details>`;
const input = (k, label, v = "", max = 120, type = "text", placeholder = "") =>
  `<label>${label}${type === "area" ? `<textarea data-field="${k}" maxlength="${max}" rows="3" placeholder="${esc(placeholder)}">${esc(v)}</textarea>` : `<input data-field="${k}" type="${type}" maxlength="${max}" placeholder="${esc(placeholder)}" value="${esc(v)}">`}</label>`;
const upload = (kind, text, multi = false, camera = false) =>
  `<label class="upload btn">${icon("photo")}${text}<input type="file" data-file="${kind}" accept="image/jpeg,image/png,image/webp" ${multi ? "multiple" : ""} ${camera ? 'capture="environment"' : ""}></label>`;
const check = (key, label, checked) =>
  `<label class="check"><input type="checkbox" role="switch" data-field="${key}" ${checked ? "checked" : ""}><span>${label}</span></label>`;
const move = (type, i, n) =>
  `<div class="row">${i ? only("up:" + type + ":" + i, "up", tr("Жоғары", "Выше", "Move up")) : ""}${i < n - 1 ? only("down:" + type + ":" + i, "down", tr("Төмен", "Ниже", "Move down")) : ""}${type === "order" ? "" : btn("remove:" + type + ":" + i, remove(), "danger")}</div>`;
function menu(d) {
  const add = tr("+ Өнім қосу", "+ Добавить позицию", "+ Add item");
  return d.cats
    .map(
      (
        c,
        i,
      ) => `<details id="cat-${i}" class="category"><summary>${esc(c.name) || category()} · ${c.items.length}</summary><div class="stack">${input("cats." + i + ".name", category(), c.name, 80)}${move("cats", i, d.cats.length)}
 ${c.items
   .map((item, j) => {
     const path = "cats." + i + ".items",
       key = path + "." + j + ".";
     return `<details id="dish-${i}-${j}"><summary>${esc(item.name) || title()} · ${esc(item.price)} ₸</summary><div class="stack">${input(key + "name", title(), item.name)}${input(key + "price", tr("Бағасы", "Цена", "Price") + " ₸", item.price, 9)}${input(key + "desc", tr("Сипаттама", "Описание", "Description"), item.desc, 300, "area")}${input(key + "photo", tr("Сурет сілтемесі", "Ссылка на фото", "Photo URL"), item.photo, 1500, "url", "https://")}${check(key + "available", tr("Сатылымда бар", "В наличии", "Available"), item.available !== false)}${move(path, j, c.items.length)}</div></details>`;
   })
   .join("")}${btn("dish:" + i, add)}</div></details>`,
    )
    .join("");
}
function design(d) {
  return `<div class="presets">${themes.map(([label, color, mode, look], i) => `<button class="preset" type="button" data-act="design:${i}" aria-pressed="${d.design === label}"><span class="mini" data-look="${look}" style="background:${palette("universal", color, null, mode === "light").vars["--hero"]}"><i></i></span>${label}</button>`).join("")}</div>
 <div class="row">${btn("light", tr("Ашық", "Светлая", "Light"), d.theme === "light" ? "primary" : "")}${btn("dark", tr("Қараңғы", "Тёмная", "Dark"), d.theme === "dark" ? "primary" : "")}</div>
 ${input("accent", tr("Бренд түсі", "Цвет бренда", "Brand color"), d.accent, 7, "color")}
 ${btn("auto", tr("Логотипке сай түс", "Цвет по логотипу", "Match logo"), d.accent === AUTO ? "primary" : "")}
 ${btn("reset", tr("Бастапқы дизайнға қайту", "Вернуть исходный дизайн", "Reset design"))}`;
}
const byPath = (obj, path) => path.split(".").reduce((o, k) => o[k], obj);
function frame(el, d, id) {
  el.draft = structuredClone(profile(d));
  el.businessId = id;
  el.locale = lang;
  el.srcdoc =
    '<!doctype html><html lang="' +
    lang +
    '"><head><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><link rel="stylesheet" href="./app/collapse.css"></head><body><main id="app"></main><div id="notice" role="status"></div><script type="module" src="./app/render.js"></script></body></html>';
}
export function editor({
  id,
  data,
  uid,
  admin,
  header,
  controls,
  exit,
  showLinks,
  statistics,
}) {
  let d = draft(data, uid),
    version = data.version || 0,
    original = JSON.stringify(d),
    busy = false,
    timer,
    dead = false,
    changed = !id;
  const dirty = () => busy || changed;
  const view = () => tr("Алдын ала қарау", "Предпросмотр", "Preview");
  const saved = () => tr("Сақталды", "Сохранено", "Saved");
  const pending = () =>
    tr(
      "Өзгерістер сақталмады",
      "Есть несохранённые изменения",
      "Unsaved changes",
    );
  const info = () => tr("Мекеме туралы", "О заведении", "Business details");
  const logoLabel = () =>
    tr("Логотип және фон", "Логотип и фон", "Logo and cover");
  const media = () => tr("Сурет таңдау", "Выбрать фото", "Choose photo");
  const camera = () => tr("Камерамен түсіру", "Снять фото", "Take photo");
  const status = (msg) => {
    const box = $("#state");
    if (box) box.textContent = msg;
  };
  function update() {
    changed = true;
    status(pending());
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (dead) return;
      changed = !id || JSON.stringify(d) !== original;
      status(changed ? pending() : saved());
      showMini();
    }, 260);
  }
  function showMini() {
    const el = $("#live");
    if (el && el.offsetWidth && !dead) {
      const fresh = el.cloneNode(false);
      el.replaceWith(fresh);
      frame(fresh, d, id);
    }
  }
  function draw(keep = true) {
    const expanded = keep ? all(".edit details[open]").map((el) => el.id) : [],
      y = keep ? scrollY : 0;
    const f = (k, label, max, type, ph) => input(k, label, d[k], max, type, ph);
    const security =
      admin && !id
        ? tr(
            "Сақтағаннан кейін иесін қосуға болады.",
            "После сохранения можно назначить владельца.",
            "Save first to assign an owner.",
          )
        : admin
          ? `<small>${tr("Кіру рұқсатын беру үшін Firebase UID енгізіңіз. Алып тастау үшін бос қалдырыңыз.", "Для доступа укажите Firebase UID. Для отзыва оставьте поле пустым.", "Enter a Firebase UID to grant access. Clear to revoke.")}</small>${f("uid", "Firebase UID", 128)}${id ? btn("restore", tr("Алдыңғы нұсқаны ашу", "Открыть прошлую версию", "Open previous version")) : ""}`
          : btn(
              "password",
              tr("Құпиясөзді өзгерту", "Изменить пароль", "Change password"),
            );
    app.innerHTML = `<section class="workspace stack">${header()}<div class="desk"><div class="edit stack">
 <div class="row">${admin ? btn("back", tr("Мекемелер", "Заведения", "Businesses"), "quiet", "back") : ""}${id ? btn("links", "NFC / QR", "", "link") : ""}</div>
 <h1>${esc(data.name) || tr("Жаңа мекеме", "Новое заведение", "New business")}</h1>
 ${id ? `<small>ID · ${esc(id)}</small>` : ""}
 ${data.statsEnabled === true && id ? btn("stats", tr("Статистиканы көру", "Посмотреть статистику", "View statistics"), "wide", "stats") : ""}
 <div class="panel settings">
 ${section(
   "info",
   "shop",
   info(),
   `<label>${tr("Мекеме түрі", "Тип заведения", "Business type")}<select data-field="type">${Object.entries(
     types(),
   )
     .map(
       ([k, v]) =>
         `<option value="${k}" ${d.type === k ? "selected" : ""}>${v}</option>`,
     )
     .join(
       "",
     )}</select></label>${f("name", title() + " *")}${f("subtitle", tr("Санат / Қала", "Категория / Город", "Category / City"))}${f("address", tr("Мекенжай", "Адрес", "Address"), 250)}${f("businessHours", tr("Жұмыс уақыты", "Часы работы", "Hours"), 160, "text", "09:00 – 21:00")}<small>${tr("Күн сайын бірдей болса, 09:00 – 21:00 түрінде жазыңыз. Ашық күйі Астана уақытымен есептеледі.", "Для ежедневного графика укажите 09:00 – 21:00. Статус по времени Астаны.", "Enter daily hours as 09:00 – 21:00 for automatic status in Astana time.")}</small>${f("infoNote", tr("Қосымша ақпарат", "Описание", "About"), 500, "area")}`,
 )}
 ${section("design", "paint", tr("Дайын дизайндар", "Готовые дизайны", "Designs"), design(d))}
 ${section("logo", "photo", logoLabel(), `<h3>${tr("Логотип", "Логотип", "Logo")}</h3>${d.logo ? `<img class="thumb" alt="" src="${esc(d.logo.startsWith("data:image/") ? d.logo : webUrl(d.logo))}">${btn("clearLogo", remove())}` : ""}${upload("logo", media())}${upload("logo", camera(), false, true)}${input("logo", "URL", d.logo.startsWith("data:") ? "" : d.logo, 1500, "url", "https://")}<h3>${tr("Фон", "Фон", "Cover")}</h3>${d.cover ? `<img class="thumb" alt="" src="${esc(d.cover)}">${btn("clearCover", remove())}` : ""}${upload("cover", media())}`)}
 ${section("contacts", "phone", labels().social, f("phone", tr("Телефон", "Телефон", "Phone"), 30, "tel") + f("whatsapp", "WhatsApp", 30, "tel") + f("instagramUrl", "Instagram", 1500, "url", "https://") + f("tiktokUrl", "TikTok", 512, "url", "https://"))}
 ${section("review", "star", "2GIS / " + labels().review, f("gisUrl", "2GIS", 1500, "url", "https://2gis.kz/…") + picker(d.gisColor) + f("bonusText", blockNames().Bonus, 500, "area"))}
 ${section("promo", "tag", labels().promo, f("offer", tr("Ұсыныс", "Предложение", "Offer"), 320, "area") + f("offerStart", tr("Басталуы", "Начало", "Start"), 10, "date") + f("offerEnd", tr("Соңғы күн", "Последний день", "Last day"), 10, "date") + `<small>${tr("Астана уақыты. Мерзімі өткенде автоматты түрде жасырылады.", "Время Астаны. Скрывается после окончания акции.", "Astana time. Automatically hidden after the end date.")}</small>`)}
 ${section("menu", "menu", nameMenu(d.type), `${menu(d)}${btn("addCat", "+ " + category())}${f("menuText", tr("Мәзір мәтіні", "Меню текстом", "Menu text"), 10000, "area")}${f("menuUrl", "URL", 1500, "url", "https://")}<div class="stack">${d.menuImages.map((v, i) => `<div class="row"><img data-page="${i}" class="thumb" alt="${i + 1}">${move("menuImages", i, d.menuImages.length)}</div>`).join("")}</div>${upload("menu", media() + " · 5", true)}${upload("menu", camera(), false, true)}`)}
 ${section("wifi", "wifi", "Wi-Fi", f("wifiName", tr("Желі атауы", "Имя сети", "Network name"), 64) + f("wifiPass", tr("Құпиясөз", "Пароль", "Password"), 128) + `<small>${tr("Тек қонақ желісін қолданыңыз. Сілтемесі бар адам деректерді көре алады.", "Используйте гостевую сеть. Данные доступны по ссылке.", "Use a guest network only. Anyone with the link can access these details.")}</small>` + btn("qr", "Wi-Fi QR"))}
 ${section("photos", "photo", labels().gallery, d.photos.map((v, i) => input("photos." + i, "URL " + (i + 1), v, 1500, "url", "https://") + move("photos", i, d.photos.length)).join("") + (d.photos.length < 8 ? btn("addPhoto", "+ " + tr("Сурет сілтемесі", "Ссылка на фото", "Photo URL")) : ""))}
 ${section("order", "grid", tr("Бөлімдер реті", "Порядок разделов", "Section order"), d.order.map((key, i) => `<div class="row sortable" draggable="true" data-index="${i}">${icon("drag")}<b>${labels()[key]}</b>${move("order", i, d.order.length)}</div>`).join(""))}
 ${section(
   "blocks",
   "eye",
   tr("Бетте көрсету", "Показывать на странице", "Show on page"),
   Object.entries(blockNames())
     .map(([k, v]) => check("blocks.show" + k, v, d.blocks["show" + k]))
     .join(""),
 )}
 ${section("security", "lock", tr("Қауіпсіздік", "Безопасность", "Security"), security)}
 </div>
 <div class="savebar"><small id="state" role="status">${changed ? pending() : saved()}</small><div>${btn("preview", view(), "", "eye")}${btn("save", saveLabel(), "primary", "check")}</div></div>
 </div><aside><b>${view()}</b><iframe id="live" title="${view()}" tabindex="-1" inert></iframe></aside></div></section>`;
    controls();
    for (const k of expanded)
      if (document.getElementById(k)) document.getElementById(k).open = true;
    if (!id && !keep) $("#sec-info").open = true;
    for (const img of all("[data-page]"))
      resolveImage(id, d.menuImages[img.dataset.page])
        .then((src) => (img.src = src))
        .catch(() => (img.alt = failed()));
    bindPicker($(".gis-picker"));
    const edit = $(".edit");
    edit.oninput = onInput;
    edit.onclick = onClick;
    edit.onchange = (e) => {
      if (e.target.dataset.file) uploadFile(e.target);
    };
    edit.onfocusout = (e) => {
      const field = e.target.dataset.field;
      if (field?.startsWith("cats.")) {
        const el = e.target.closest("details");
        const obj = byPath(d, field.split(".").slice(0, -1).join("."));
        $("summary", el).textContent =
          (obj.name || title()) +
          " · " +
          (obj.items?.length ?? obj.price + " ₸");
      }
    };
    let from;
    edit.ondragstart = (e) => {
      const row = e.target.closest(".sortable");
      if (row) {
        from = +row.dataset.index;
        e.dataTransfer.setData("text/plain", from);
      }
    };
    edit.ondragover = (e) => {
      if (e.target.closest(".sortable")) e.preventDefault();
    };
    edit.ondrop = (e) => {
      const row = e.target.closest(".sortable");
      if (!row || from == null) return;
      e.preventDefault();
      d.order.splice(+row.dataset.index, 0, d.order.splice(from, 1)[0]);
      from = null;
      redraw();
    };
    edit.ondragend = () => (from = null);
    scrollTo(0, y);
    showMini();
  }

  function onInput(e) {
    const k = e.target.dataset.field;
    if (!k) return;
    const path = k.split("."),
      last = path.pop(),
      parent = path.length ? byPath(d, path.join(".")) : d;
    parent[last] =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;
    if (k === "type") {
      draw();
    }
    if (k === "offer" && d.offer && !d.offerStart) {
      d.offerStart = astana().slice(0, 10);
      $("[data-field=offerStart]").value = d.offerStart;
    }
    const feature = {
      menuText: "Menu",
      menuUrl: "Menu",
      wifiName: "Wifi",
      instagramUrl: "Instagram",
      tiktokUrl: "TikTok",
      whatsapp: "Whatsapp",
      gisUrl: "Rating",
      phone: "Phone",
      offer: "Promo",
      bonusText: "Bonus",
    }[k];
    if (feature && parent[last] && !d.blocks["show" + feature]) {
      d.blocks["show" + feature] = true;
      $('[data-field="blocks.show' + feature + '"]').checked = true;
    }
    update();
  }
  function redraw(focus) {
    draw();
    update();
    if (focus) reveal(focus);
  }
  function reveal(k) {
    const el = $('[data-field="' + k + '"]');
    if (!el) return;
    for (let p = el.parentElement; p; p = p.parentElement)
      if (p.tagName === "DETAILS") p.open = true;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "center" });
  }
  function lock(value) {
    busy = value;
    app.inert = value;
  }
  async function uploadFile(el) {
    const files = Array.from(el.files),
      kind = el.dataset.file;
    el.value = "";
    if (!files.length || busy) return;
    if (kind === "menu" && files.length + d.menuImages.length > 5)
      return toast(tr("Ең көбі 5 сурет", "Не более 5 фото", "Up to 5 images"));
    lock(true);
    const images = [];
    try {
      for (const file of files) {
        status(loading() + " " + (images.length + 1) + " / " + files.length);
        images.push(await compress(file, kind));
      }
      if (kind === "menu") {
        d.menuImages.push(...images);
        d.blocks.showMenu = true;
      } else d[kind] = images[0];
      redraw();
    } catch {
      status(
        tr(
          "20 МБ-тан кіші JPG, PNG немесе WebP таңдаңыз.",
          "Выберите JPG, PNG или WebP до 20 МБ.",
          "Choose JPG, PNG or WebP under 20 MB.",
        ),
      );
    } finally {
      lock(false);
    }
  }
  async function onClick(e) {
    const el = e.target.closest("[data-act]");
    if (!el || busy) return;
    const [key, k, n] = el.dataset.act.split(":"),
      i = Number(n);
    switch (key) {
      case "back":
        return exit();
      case "links":
        return showLinks(id);
      case "stats":
        return statistics(id, data.name);
      case "preview": {
        const scroll = scrollY,
          dlg = modal(view(), `<iframe title="${view()}"></iframe>`, "preview");
        const button = $("header button", dlg);
        button.innerHTML = icon("back") + back();
        button.className = "";
        button.setAttribute("aria-label", back());
        frame($("iframe", dlg), d, id);
        dlg.addEventListener("close", () => {
          el.focus({ preventScroll: true });
          scrollTo(0, scroll);
        });
        return;
      }
      case "save":
        return save();
      case "password":
        return passwordDialog();
      case "restore": {
        if (
          !(await ask(
            tr(
              "Алдыңғы нұсқаны ашып, осы өзгерістерді ауыстырасыз ба?",
              "Заменить правки прошлой версией?",
              "Replace draft with previous version?",
            ),
            back(),
          ))
        )
          return;
        lock(true);
        try {
          const old = await db.get(id, "previousProfiles");
          if (!old || old.retired)
            return toast(
              tr(
                "Алдыңғы нұсқа жоқ",
                "Нет предыдущей версии",
                "No previous version",
              ),
            );
          d = draft(old, d.uid);
          redraw();
        } catch {
          toast(failed());
        } finally {
          lock(false);
        }
        return;
      }
      case "design":
        [d.design, d.accent, d.theme] = themes[+k];
        break;
      case "light":
      case "dark":
        d.theme = key;
        break;
      case "auto":
        d.accent = AUTO;
        break;
      case "reset":
        d.design = data.design || "";
        d.theme = data.theme || "light";
        d.accent = data.accent || AUTO;
        break;
      case "clearLogo":
        d.logo = "";
        break;
      case "clearCover":
        d.cover = "";
        break;
      case "qr": {
        if (!d.wifiName.trim()) return reveal("wifiName");
        try {
          const { renderWifi } = await import("../wifi-qr.js");
          modal(
            "Wi-Fi",
            `<div class="qr">${qr(renderWifi(d.wifiName, d.wifiPass), "wifi")}</div>`,
          );
        } catch {
          toast(failed());
        }
        return;
      }
      case "addPhoto":
        d.blocks.showGallery = true;
        d.photos.push("");
        return redraw("photos." + (d.photos.length - 1));
      case "addCat":
        d.blocks.showMenu = true;
        d.cats.push({ name: "", items: [{ name: "", price: "" }] });
        return redraw("cats." + (d.cats.length - 1) + ".name");
      case "dish":
        d.cats[k].items.push({ name: "", price: "" });
        return redraw(
          "cats." + k + ".items." + (d.cats[k].items.length - 1) + ".name",
        );
      case "remove":
      case "up":
      case "down": {
        const list = byPath(d, k),
          to = i + (key === "up" ? -1 : 1);
        if (key === "remove") {
          if (
            !(await ask(
              tr(
                "Тізімнен алып тастайсыз ба?",
                "Убрать из списка?",
                "Remove from the list?",
              ),
              remove(),
              true,
            ))
          )
            return;
          list.splice(i, 1);
        } else if (to >= 0 && to < list.length)
          list.splice(to, 0, list.splice(i, 1)[0]);
        break;
      }
      default:
        return;
    }
    redraw();
  }
  function validate() {
    const bad = (
      k,
      msg = tr(
        "Осы өрісті тексеріңіз",
        "Проверьте это поле",
        "Check this field",
      ),
    ) => {
      reveal(k);
      toast(msg);
      return false;
    };
    if (!d.name.trim()) return bad("name");
    for (const k of ["phone", "whatsapp"])
      if (d[k] && !whatsappNumber(d[k])) return bad(k);
    for (const k of ["menuUrl", "instagramUrl"])
      if (d[k] && !webUrl(d[k])) return bad(k);
    if (d.tiktokUrl && !tiktokLink(d.tiktokUrl)) return bad("tiktokUrl");
    if (
      d.gisUrl &&
      !get2GisReviewLinks(d.gisUrl).preferredUrl &&
      d.gisUrl !== data.gisUrl
    )
      return bad("gisUrl");
    if (d.logo && !d.logo.startsWith("data:image/") && !webUrl(d.logo))
      return bad("logo");
    if (d.offer && (!d.offerStart || !d.offerEnd || d.offerEnd < d.offerStart))
      return bad(d.offerStart ? "offerEnd" : "offerStart");
    for (const [i, url] of d.photos.entries())
      if (!webUrl(url).startsWith("https://")) return bad("photos." + i);
    if (
      d.rawCatalog &&
      JSON.stringify(menuCatalog(d.rawCatalog)) !==
        JSON.stringify(JSON.parse(d.rawCatalog))
    )
      return bad(
        "menuText",
        tr(
          "Ескі мәзірді тексеріңіз.",
          "Проверьте старое меню.",
          "Check the legacy catalog.",
        ),
      );
    for (const [i, c] of d.cats.entries()) {
      if (!c.name.trim() || !c.items.length) return bad("cats." + i + ".name");
      for (const [j, item] of c.items.entries()) {
        const path = "cats." + i + ".items." + j + ".";
        if (!item.name.trim()) return bad(path + "name");
        if (!/^\d{1,9}$/.test(item.price)) return bad(path + "price");
        if (item.photo && !webUrl(item.photo)) return bad(path + "photo");
      }
    }
    if (new TextEncoder().encode(profile(d).menuCatalog).length > 60000)
      return bad(
        "menuText",
        tr("Мәзір тым үлкен", "Меню слишком большое", "Menu exceeds 60 KB"),
      );
    return true;
  }
  async function save() {
    if (busy) return;
    if (!navigator.onLine)
      return toast(tr("Интернет жоқ", "Нет интернета", "Offline"));
    clearTimeout(timer);
    lock(true);
    try {
      if (!validate()) return;
      const creating = !id;
      if (!creating && JSON.stringify(d) === original) {
        changed = false;
        status(saved());
        return;
      }
      const next = id || "nfc-" + crypto.randomUUID().slice(0, 12);
      status(tr("Сақталуда…", "Сохранение…", "Saving…"));
      const owner = admin && d.uid.trim() !== uid ? d.uid.trim() : undefined;
      d.menuImages = await db.save(
        next,
        profile(d),
        version,
        creating,
        creating ? undefined : owner,
      );
      version++;
      id = next;
      data = { ...data, ...profile(d) };
      d.rawCatalog = data.menuCatalog;
      changed = false;
      uid = d.uid.trim();
      d.uid = uid;
      original = JSON.stringify(d);
      draw();
      toast(saved());
      if (creating) {
        showLinks(id);
      }
    } catch (e) {
      changed = true;
      status(
        e.message === "stale"
          ? tr(
              "Басқа терезеде өзгерді. Мәтінді көшіріп, бетті қайта ашыңыз.",
              "Данные изменены в другом окне. Скопируйте текст и откройте заново.",
              "Changed in another tab. Copy your edits and reopen.",
            )
          : pending() + " · " + failed(),
      );
    } finally {
      lock(false);
    }
  }
  draw(false);
  const resize = matchMedia("(min-width: 960px)");
  resize.addEventListener("change", showMini);
  return {
    dirty,
    translate: () => draw(),
    destroy() {
      dead = true;
      clearTimeout(timer);
      resize.removeEventListener("change", showMini);
    },
    async leave() {
      if (busy) return false;
      if (!id || JSON.stringify(d) !== original)
        return ask(
          tr(
            "Сақталмаған өзгерістер жоғалады.",
            "Несохранённые изменения будут потеряны.",
            "Unsaved changes will be lost.",
          ),
          tr("Сақтамай шығу", "Выйти без сохранения", "Discard and exit"),
          true,
        );
      return true;
    },
  };
}
function passwordDialog() {
  const name = tr("Құпиясөз", "Пароль", "Password");
  const dlg = modal(
    name,
    input("old", tr("Қазіргі", "Текущий", "Current"), "", 128, "password") +
      input("new", tr("Жаңа", "Новый", "New"), "", 128, "password") +
      input(
        "again",
        tr("Қайталау", "Повторите", "Repeat"),
        "",
        128,
        "password",
      ) +
      btn("submit", saveLabel(), "primary"),
  );
  $("[data-act=submit]", dlg).onclick = async () => {
    const [old, next, again] = all("input", dlg).map((el) => el.value);
    if (!old || next.length < 8 || next !== again)
      return toast(
        tr(
          "Кемі 8 таңба енгізіп, қайталаңыз.",
          "Введите не менее 8 символов и повторите.",
          "Use at least 8 characters and repeat.",
        ),
      );
    dlg.inert = true;
    dlg.dataset.busy = "1";
    dlg.oncancel = (e) => e.preventDefault();
    try {
      await db.changePassword(old, next);
      dlg.close();
      setTimeout(() => toast(tr("Өзгертілді", "Изменено", "Changed")), 50);
    } catch {
      toast(failed());
    } finally {
      dlg.inert = false;
      delete dlg.dataset.busy;
      dlg.oncancel = null;
    }
  };
}
