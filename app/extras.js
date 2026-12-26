import {
  $,
  all,
  astana,
  activeHours,
  orderOf,
  track,
  safe,
  link,
  str,
} from "./core.js";
import { webUrl } from "../js/links.js";
export function extras(data, id, preview) {
  const sheet = $(".curved-sheet"),
    ru = () => document.documentElement.lang === "ru";
  const blocks = data.blocks || {},
    sections = {
      review: $("#ui-feedback-card"),
      services: $(".services"),
      social: $(".socials"),
      info: $("#business-info"),
    };
  const make = () => {
    const s = document.createElement("section");
    s.className = "bento-card rounded-2xl p-4 space-y-2";
    sheet.insertBefore(s, $("footer"));
    return s;
  };
  const anchor = (href, text, kind) => {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = text;
    a.style.cssText =
      "display:block;min-height:44px;padding:10px 0;font-weight:600;color:var(--brand)";
    a.onclick = (e) => {
      if (preview) e.preventDefault();
      else if (data.statsEnabled) track(id, kind);
    };
    return a;
  };
  if (blocks.showInfo === false) sections.info.hidden = true;
  const match = str(data.businessHours)
    .trim()
    .match(
      /^([01]\d:[0-5]\d|2[0-3]:[0-5]\d)\s*[–—-]\s*([01]\d:[0-5]\d|2[0-3]:[0-5]\d)$/,
    );
  const badge = document.createElement("b");
  if (match) sections.info.append(badge);
  let map;
  if (data.address) {
    map = anchor(
      webUrl(data.gisUrl) ||
        "https://2gis.kz/search/" + encodeURIComponent(data.address),
      "",
      "gis",
    );
    sections.info.append(map);
  }
  if (data.offer && blocks.showPromo !== false) sections.promo = make();
  sections.social = sections.social.closest(".swipe-wrap") || sections.social;
  if (Array.isArray(data.photos) && blocks.showGallery !== false) {
    const list = data.photos.map(webUrl).filter(Boolean).slice(0, 8);
    if (list.length) {
      const s = (sections.gallery = make());
      s.style.cssText =
        "display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:8px";
      list.forEach((v, i) => {
        const a = document.createElement("button");
        a.style.cssText =
          "flex:none;width:75%;scroll-snap-align:start;margin:0";
        a.innerHTML = `<img style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px" alt="Фото ${i + 1}" loading="lazy" src="${safe(v)}">`;
        $("img", a).onerror = () => {
          a.remove();
          if (!s.childElementCount) s.remove();
        };
        a.onclick = () => {
          const d = document.createElement("dialog");
          d.style.cssText =
            "width:100vw;max-width:100%;height:100dvh;max-height:100%;background:#111;color:white";
          d.innerHTML =
            '<button style="width:56px;height:56px" aria-label="Close">✕</button><div style="display:flex;overflow:auto;scroll-snap-type:x mandatory">' +
            list
              .map(
                (url) =>
                  `<img src="${safe(url)}" style="flex:none;width:100%;height:84dvh;object-fit:contain;scroll-snap-align:center" alt="">`,
              )
              .join("") +
            "</div>";
          document.body.append(d);
          $("button", d).onclick = () => d.close();
          d.onclose = () => d.remove();
          d.showModal();
          $("div", d).scrollLeft = d.clientWidth * i;
        };
        s.append(a);
      });
    }
  }
  function refresh() {
    if (match)
      badge.textContent = activeHours(match[1], match[2])
        ? ru()
          ? "Сейчас открыто"
          : "Қазір ашық"
        : ru()
          ? "Сейчас закрыто"
          : "Қазір жабық";
    if (map) map.textContent = ru() ? "Открыть на карте ↗" : "Картадан ашу ↗";
    if (sections.promo) {
      const today = astana().slice(0, 10);
      sections.promo.hidden = !(
        data.offerStart <= today && today <= data.offerEnd
      );
      sections.promo.innerHTML = `<strong>${ru() ? "Акция" : "Акция"} · ${safe(data.offerEnd)}</strong><p>${safe(data.offer)}</p>`;
    }
  }
  orderOf(data.order).forEach((s, i) => {
    if (sections[s]) sections[s].style.order = i;
  });
  $("footer").style.order = 10;
  refresh();
  if (!preview) setInterval(refresh, 60000);
  for (const b of all(".language-switch button"))
    b.addEventListener("click", refresh);
}
