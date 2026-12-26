import { colorGis } from "./gis-color.js";
import {
  $,
  all,
  lang,
  tr,
  btn,
  only,
  copy,
  safe as esc,
  str,
  toast,
  modal,
  retry,
  loading,
  failed,
  labels,
} from "./core.js";
import { resolveImage } from "./media.js";
import { menuCatalog } from "../js/menu.js";
import { webUrl } from "../js/links.js";
function viewer(d, list, index, id, demo) {
  const box = $(".inner", d);
  d.classList.add("viewer");
  box.innerHTML = `<div class="stage"><img alt=""><div role="status"></div></div><div class="row">${only("prev", "back", tr("Алдыңғы", "Назад", "Previous"))}<b></b>${btn("zoom", "2×")}${only("next", "next", tr("Келесі", "Далее", "Next"))}</div>`;
  const stage = $(".stage", box),
    img = $("img", box),
    status = $("[role=status]", box);
  const prev = $("[data-act=prev]", box),
    next = $("[data-act=next]", box);
  let seq = 0,
    start;
  async function go(n) {
    if (n < 0 || n >= list.length) return;
    index = n;
    const current = ++seq;
    img.hidden = true;
    stage.classList.remove("zoom");
    status.textContent = loading();
    prev.disabled = n === 0;
    next.disabled = n === list.length - 1;
    $("b", box).textContent = n + 1 + " / " + list.length;
    try {
      const src = demo ? list[n] : await resolveImage(id, list[n]);
      if (current !== seq || !d.open) return;
      if (!src) throw Error();
      img.src = src;
      await img.decode();
      if (current !== seq) return;
      img.hidden = false;
      status.textContent = "";
    } catch {
      if (current === seq) {
        status.innerHTML = btn("retry", retry());
        $("button", status).onclick = () => go(n);
      }
    }
  }
  prev.onclick = () => go(index - 1);
  next.onclick = () => go(index + 1);
  img.onclick = $("[data-act=zoom]", box).onclick = () =>
    stage.classList.toggle("zoom");
  d.onkeydown = (e) => {
    if (e.key === "ArrowRight") next.click();
    if (e.key === "ArrowLeft") prev.click();
  };
  stage.ontouchstart = (e) =>
    (start = e.touches.length === 1 ? e.touches[0] : null);
  stage.ontouchend = (e) => {
    if (!start || stage.classList.contains("zoom")) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    if (
      Math.abs(dx) >
      Math.max(50, Math.abs(e.changedTouches[0].clientY - start.clientY))
    )
      go(index + (dx < 0 ? 1 : -1));
  };
  go(index);
}
export async function interact({
  d,
  p,
  id,
  act,
  wa,
  gis,
  photos,
  demo,
  blocked,
  event,
  prevent,
}) {
  const box = $(".inner", d);
  const action = (id, fn) => {
    const el = $('[data-act="' + id + '"]', box);
    if (el) el.onclick = fn;
  };
  if (act.startsWith("photo"))
    return viewer(d, photos, Number(act.slice(5)), id, false);
  if (act === "wifi") {
    const pass = str(p.wifiPass);
    box.innerHTML = `<h3 class="raw">${esc(p.wifiName)}</h3><p class="raw">${esc(pass) || tr("Ашық желі", "Открытая сеть", "Open network")}</p>${pass ? btn("copy", tr("Құпиясөзді көшіру", "Скопировать пароль", "Copy password"), "primary wide") : ""}<div class="qr"></div>`;
    action("copy", () => copy(pass));
    try {
      const { renderWifi } = await import("../wifi-qr.js");
      $(".qr", box).innerHTML =
        `<img alt="Wi-Fi QR" src="${renderWifi(p.wifiName, pass)}">`;
    } catch {
      $(".qr", box).textContent = "QR · " + failed();
    }
    return;
  }
  if (act === "menu") {
    const list = demo
        ? p.demoPages
        : Array.isArray(p.menuImages)
          ? p.menuImages.slice(0, 5)
          : [],
      cats = menuCatalog(p.menuCatalog),
      url = webUrl(p.menuUrl);
    if (list.length && !cats.length && !p.menuText && !url)
      return viewer(d, list, 0, id, demo);
    const search = tr("Іздеу", "Поиск", "Search");
    box.innerHTML = `${list.length ? btn("pages", labels().gallery + " · " + list.length, "wide", "photo") : ""}${url ? btn("url", tr("Сілтемені ашу", "Открыть ссылку", "Open link") + " ↗", "wide") : ""}${cats.length ? `<input type="search" placeholder="${search}" aria-label="${search}"><div class="chips"></div><div class="catalog"></div>` : ""}<p class="raw">${esc(p.menuText)}</p>`;
    action("url", () =>
      blocked ? prevent() : window.open(url, "_blank", "noopener"),
    );
    action("pages", () =>
      viewer(modal(labels().gallery, ""), list, 0, id, demo),
    );
    if (!cats.length) return;
    const nf = new Intl.NumberFormat("ru-RU"),
      searchBox = $("input", box);
    function draw() {
      const term = searchBox.value.toLocaleLowerCase().trim();
      const rows = cats
        .map((c) => ({
          ...c,
          items: c.items.filter((i) =>
            [i.name, str(i.desc), c.name]
              .join(" ")
              .toLocaleLowerCase()
              .includes(term),
          ),
        }))
        .filter((c) => c.items.length);
      $(".chips", box).innerHTML = rows
        .map((c, i) => btn("jump" + i, esc(c.name)))
        .join("");
      $(".catalog", box).innerHTML =
        rows
          .map(
            (c) =>
              `<details open><summary>${esc(c.name)}</summary>${c.items.map((i) => `<div class="dish">${webUrl(i.photo) ? `<img src="${esc(webUrl(i.photo))}" loading="lazy" alt="" width="64" height="64">` : ""}<div>${esc(i.name)}<small>${esc(str(i.desc))}</small></div><strong>${i.available === false ? tr("Жоқ", "Нет в наличии", "Sold out") : nf.format(i.price) + " ₸"}</strong></div>`).join("")}</details>`,
          )
          .join("") || tr("Табылмады", "Ничего не найдено", "No results");
      all(".chips button", box).forEach(
        (a, i) =>
          (a.onclick = () => {
            const item = all("details", box)[i];
            item.open = true;
            item.scrollIntoView({ block: "start" });
          }),
      );
      for (const img of all(".dish img", box))
        img.onerror = () => (img.hidden = true);
    }
    let timer;
    searchBox.oninput = () => {
      clearTimeout(timer);
      timer = setTimeout(draw, 120);
    };
    draw();
    return;
  }
  let rating = Number(act.slice(4)) || 0;
  const low = rating > 0 && rating < 4 && wa,
    link = gis.preferredUrl;
  const send = tr("WhatsApp-та ашу", "Открыть WhatsApp", "Open WhatsApp"),
    review = tr("2GIS-те пікір жазу", "Написать в 2ГИС", "Write on 2GIS");
  const tags = tr(
    ["Қызмет", "Сапа", "Баға", "Тазалық"],
    ["Сервис", "Качество", "Цены", "Чистота"],
    ["Service", "Quality", "Prices", "Cleanliness"],
  );
  const text = tr("Пікіріңіз", "Ваш отзыв", "Your feedback");
  box.innerHTML = `<div class="stars">${[1, 2, 3, 4, 5].map((n) => only("rate" + n, "star", n + " / 5")).join("")}</div><div class="chips">${tags.map((t) => btn("tag", t)).join("")}</div><label>${text}<textarea maxlength="1200" rows="3"></textarea></label><small>${tr("Мәтінді өзіңіз тексеріп, жіберіңіз.", "Проверьте и отправьте текст самостоятельно.", "Review and submit the message yourself.")}</small><div class="stack">${wa ? btn("wa", send, low || !link ? "primary" : "") : ""}${link ? btn("gis", review, low ? "" : "primary") : ""}${gis.webReviewUrl && link !== gis.webReviewUrl ? btn("web", tr("Браузерде ашу", "В браузере", "Open in browser")) : ""}</div>${link ? `<details><summary>${tr("Мәтін үлгілері", "Примеры текста", "Writing ideas")}</summary><div class="examples"></div></details>` : ""}`;
  colorGis($('[data-act="gis"]', box), p.gisColor);
  function paint() {
    all(".stars button", box).forEach((el, i) => {
      el.setAttribute("aria-pressed", i < rating);
      el.onclick = () => {
        rating = i + 1;
        paint();
      };
    });
  }
  paint();
  all(".chips button", box).forEach(
    (el) =>
      (el.onclick = () =>
        el.setAttribute(
          "aria-pressed",
          el.getAttribute("aria-pressed") !== "true",
        )),
  );
  const field = $("textarea", box);
  action("wa", () => {
    if (blocked) return prevent();
    const msg = [
      p.name,
      rating ? rating + "/5" : "",
      all(".chips [aria-pressed=true]", box)
        .map((el) => el.textContent)
        .join(", "),
      field.value,
    ]
      .filter(Boolean)
      .join("\n");
    event("wa");
    window.open(
      "https://wa.me/" + wa + "?text=" + encodeURIComponent(msg),
      "_blank",
      "noopener",
    );
  });
  for (const key of ["gis", "web"])
    action(key, async () => {
      if (blocked) return prevent();
      if (field.value.trim()) await copy(field.value);
      event("gis");
      d.close();
      location.assign(key === "web" ? gis.webReviewUrl : link);
    });
  if (link) {
    const { reviewTemplates, chooseReviewTemplateIndices } =
      await import("../js/review-templates.js");
    const samples =
      lang === "en"
        ? [
            "I visited for …",
            "What stood out was …",
            "One improvement would be …",
          ]
        : reviewTemplates(p.type, lang, chooseReviewTemplateIndices());
    $(".examples", box).innerHTML = samples
      .map((s, i) => btn("sample" + i, esc(s)))
      .join("");
    samples.forEach((s, i) =>
      action("sample" + i, () => {
        field.value = [field.value, s].filter(Boolean).join(" ");
        field.focus();
      }),
    );
  }
}
