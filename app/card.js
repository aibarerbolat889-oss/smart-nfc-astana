import {
  $,
  all,
  app,
  lang,
  languages,
  setLanguage,
  tr,
  icon,
  safe as esc,
  btn,
  only,
  modal,
  toast,
  copy,
  read,
  store,
  link,
  themes,
  str,
  astana,
  activeHours,
  orderOf,
  labels,
  nameMenu,
  track,
  failed,
  loading,
} from "./core.js";
import {
  webUrl,
  whatsappNumber,
  get2GisReviewLinks,
  tiktokLink,
} from "../js/links.js";
import {
  palette,
  paint,
  bindLogo,
  applyCover,
  unpackImages,
} from "../brand.js";
import { imageUrl } from "./media.js";
const themeKey = "smart_nfc_user_theme_v1";
const anchor = (href, text, event = "", cls = "") =>
  `<a class="btn ${cls}" data-event="${event}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${text}</a>`;
export function card(root, p, { id, preview = false, demo = false } = {}) {
  const b = p.blocks || {},
    shown = (k) => b["show" + k] !== false;
  const style = themes.find((s) => s[0] === p.design);
  const name = str(p.name) || "Smart NFC",
    wa = whatsappNumber(str(p.whatsapp)),
    phone = whatsappNumber(str(p.phone));
  const gis = get2GisReviewLinks(p.gisUrl, navigator.userAgent),
    map = gis.preferredUrl && webUrl(p.gisUrl);
  const photos = Array.isArray(p.photos)
    ? p.photos.map(imageUrl).filter(Boolean).slice(0, 8)
    : [];
  const media = unpackImages(p.logo);
  let theme = (!preview && read(themeKey)) || p.theme || "light",
    lock = 0;
  const event = (k) => {
    if (!preview && !demo && p.statsEnabled === true) track(id, k);
  };
  const prevent = () =>
    toast(
      tr(
        "Алдын ала қарау · сілтеме ашылмайды",
        "Просмотр · переход отключён",
        "Preview · external links disabled",
      ),
    );
  const clock = () => {
    const match = str(p.businessHours)
      .trim()
      .match(/^([01]\d|2[0-3]):([0-5]\d)\s*[-–—]\s*([01]\d|2[0-3]):([0-5]\d)$/);
    if (!match) return "";
    return activeHours(match[1] + ":" + match[2], match[3] + ":" + match[4])
      ? tr("Қазір ашық", "Сейчас открыто", "Open now")
      : tr("Қазір жабық", "Сейчас закрыто", "Closed now");
  };
  function draw() {
    const section = {};
    const today = astana().slice(0, 10);
    if (
      p.offer &&
      p.offerStart <= today &&
      today <= p.offerEnd &&
      shown("Promo")
    )
      section.promo = `<section class="offer panel"><div>${icon("tag")} ${labels().promo}</div><strong>${esc(p.offer)}</strong><small>${tr("Соңғы күн", "Последний день", "Last day")} · ${esc(p.offerEnd.split("-").reverse().join("."))}</small></section>`;
    const bonus = shown("Bonus") && str(p.bonusText).trim(),
      rate = shown("Rating") && (map || wa);
    if (bonus || rate)
      section.review = `<section class="panel rating">${bonus ? `<p class="bonus">${esc(bonus)}</p>` : ""}${rate ? `<h2>${tr("Қалай бағалайсыз?", "Как вам у нас?", "How was your visit?")}</h2><div class="stars">${[1, 2, 3, 4, 5].map((i) => only("star" + i, "star", i + " / 5")).join("")}</div>${btn("review", map ? tr("2GIS-те пікір қалдыру", "Оставить отзыв в 2ГИС", "Review on 2GIS") : tr("Пікір жазу", "Написать отзыв", "Send feedback"), "primary wide", "next")}` : ""}</section>`;
    const menu =
      shown("Menu") &&
      (webUrl(p.menuUrl) ||
        str(p.menuText).trim() ||
        p.menuImages?.length ||
        str(p.menuCatalog).length > 2 ||
        demo);
    const wifi = shown("Wifi") && str(p.wifiName).trim();
    if (menu || wifi)
      section.services = `<section class="services">${menu ? btn("menu", esc(nameMenu(p.type)), "tile", "menu") : ""}${wifi ? btn("wifi", "Wi-Fi", "tile", "wifi") : ""}</section>`;
    const social = [
      ["Instagram", webUrl(p.instagramUrl), "ig"],
      ["TikTok", tiktokLink(p.tiktokUrl), "tt"],
      ["Whatsapp", wa && "https://wa.me/" + wa, "wa"],
    ]
      .map(([k, url, key]) =>
        shown(k) && url
          ? anchor(
              url,
              (k === "Whatsapp"
                ? icon("phone")
                : `<img alt="" width="24" height="24" src="./assets/icons/${k.toLowerCase()}.png">`) +
                (k === "Whatsapp" ? "WhatsApp" : k),
              key,
            )
          : "",
      )
      .join("");
    const contacts =
      (phone && shown("Phone")
        ? anchor(
            "tel:+" + phone,
            icon("phone") + tr("Қоңырау шалу", "Позвонить", "Call"),
            "call",
          )
        : "") +
      ((phone && shown("Phone")) || (wa && shown("Whatsapp"))
        ? btn(
            "contact",
            tr("Контакт сақтау", "Сохранить контакт", "Save contact"),
            "",
            "contact",
          )
        : "");
    if (social || contacts)
      section.social = `<section class="social">${social}${contacts}</section>`;
    const address = str(p.address).trim();
    if (shown("Info") && (address || p.businessHours || p.infoNote))
      section.info = `<section class="panel details">${address ? `<div>${icon("pin")}<span>${esc(address)}</span></div>${anchor(map || "https://2gis.kz/search/" + encodeURIComponent(address), tr("Картадан ашу", "Открыть на карте", "View on map") + " ↗", "gis")}` : ""}${p.businessHours ? `<div>${icon("time")}<span>${esc(p.businessHours)} <b data-clock>${clock()}</b></span></div>` : ""}${p.infoNote ? `<p>${esc(p.infoNote)}</p>` : ""}</section>`;
    if (photos.length && shown("Gallery"))
      section.gallery = `<section class="strip">${photos.map((v, i) => `<button data-act="photo${i}"><img alt="${labels().gallery} ${i + 1}" loading="lazy" src="${esc(v)}"></button>`).join("")}</section>`;
    root.classList.add("public");
    root.dataset.look = style?.[3] ?? 0;
    root.dataset.mode = theme;
    root.innerHTML = `<article class="card"><header class="hero"><div class="tools">${only("share", "share", tr("Бөлісу", "Поделиться", "Share"))}${demo ? "DEMO" : ""}${preview ? "" : languages()}${only("theme", "theme", tr("Тақырыпты өзгерту", "Сменить тему", "Switch theme"))}</div><div class="identity"><div class="seal"><img width="88" height="88" hidden fetchpriority="high" alt=""><span>${esc(Array.from(name).slice(0, 2).join("").toUpperCase())}</span></div><h1>${esc(name)}</h1>${p.subtitle ? `<p>${esc(p.subtitle)}</p>` : ""}</div></header><div class="sheet">${orderOf(
      p.order,
    )
      .map((k) => section[k] || "")
      .join(
        "",
      )}<footer>${id && !preview ? btn("lock", "Smart NFC", "quiet", "lock") : "Smart NFC"}</footer></div></article>`;
    const img = $(".seal img", root);
    applyCover($(".hero", root), media.cover);
    bindLogo(img, demo ? media.logo : imageUrl(media.logo), (show, color) => {
      if (!root.contains(img)) return;
      img.hidden = !show;
      img.nextElementSibling.hidden = show;
      paint(root, palette(str(p.type), str(p.accent), color, theme !== "dark"));
      if (root === app)
        document.body.style.background =
          "var(--page-bg," + root.style.getPropertyValue("--page-bg") + ")";
    });
    if (!preview)
      $(".language", root).onchange = (e) => {
        setLanguage(e.target.value);
        if (!style && lang !== "en") location.reload();
        else draw();
      };
    for (const im of all(".strip img", root))
      im.onerror = () => (im.parentElement.hidden = true);
  }
  draw();
  if (!preview) {
    let date = astana().slice(0, 10);
    const tick = () => {
      if (date !== astana().slice(0, 10)) {
        date = astana().slice(0, 10);
        draw();
      } else if ($("[data-clock]", root))
        $("[data-clock]", root).textContent = clock();
    };
    const timer = setInterval(tick, 60000);
    window.addEventListener("pagehide", () => clearInterval(timer), {
      once: true,
    });
  }
  root.onclick = async (e) => {
    const hit = e.target.closest("a,button");
    if (!hit) return;
    if (hit.href) {
      if (preview || demo) {
        e.preventDefault();
        prevent();
      } else event(hit.dataset.event);
      return;
    }
    const act = hit.dataset.act;
    if (act === "theme") {
      theme = theme === "dark" ? "light" : "dark";
      if (!preview) store(themeKey, theme);
      draw();
      return;
    }
    if (act === "lock") {
      if (++lock === 5) location.assign(link(id, true));
      return;
    }
    if (act === "share") {
      if (preview) return prevent();
      if (navigator.share)
        try {
          await navigator.share({ title: name, url: location.href });
          return;
        } catch (err) {
          if (err.name === "AbortError") return;
        }
      return copy(location.href);
    }
    if (act === "contact") {
      if (preview || demo) return prevent();
      const clean = (v) =>
        str(v)
          .replace(/\\/g, "\\\\")
          .replace(/\r?\n/g, "\\n")
          .replace(/[;,]/g, "\\$&");
      const data = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        "FN:" + clean(name),
        "N:" + clean(name) + ";;;;",
        "TEL;TYPE=WORK:+" + ((shown("Phone") && phone) || wa),
        "URL:" + clean(location.href),
        "END:VCARD",
        "",
      ].join("\r\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([data], { type: "text/vcard" }));
      a.download = "contact.vcf";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      return;
    }
    if (act === "wifi" || act === "menu") event(act);
    if (
      act === "menu" &&
      webUrl(p.menuUrl) &&
      !str(p.menuText).trim() &&
      !p.menuImages?.length &&
      !(str(p.menuCatalog).length > 2) &&
      !demo
    ) {
      if (preview) return prevent();
      window.open(webUrl(p.menuUrl), "_blank", "noopener");
      return;
    }
    const title =
      act === "menu"
        ? nameMenu(p.type)
        : act === "wifi"
          ? "Wi-Fi"
          : act.startsWith("photo")
            ? labels().gallery
            : labels().review;
    const d = modal(title, loading(), "guest-dialog");
    d.style.cssText = root.style.cssText;
    d.dataset.mode = theme;
    try {
      const { interact } = await import("./actions.js");
      if (d.open)
        await interact({
          d,
          p,
          id,
          act,
          wa,
          gis,
          photos,
          demo,
          blocked: preview || demo,
          event,
          prevent,
        });
    } catch {
      if (d.open) $(".inner", d).textContent = failed();
    }
  };
}
