import {
  $,
  all,
  icon,
  lang,
  btn,
  tr,
  modal,
  safe,
  events,
  astana,
  failed,
  retry,
  loading,
  back,
} from "./core.js";
const channelInfo = {
  menu: ["menu", "#dd8436"],
  wifi: ["wifi", "#307bd4"],
  gis: ["pin", "#659f25"],
  wa: ["whatsapp.svg", "#1bb965"],
  ig: ["instagram.png", "#da4f8b"],
  tt: ["tiktok.png", "#68718a"],
  call: ["phone", "#8862c9"],
};
const lineIcon = (path) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
const tap = lineIcon(
  "M10 9l10 4-4 1.8 4.3 4.2-1.8 1.8-4.2-4.3-1.8 4zM9 3v2M3 9h2M4 4l1.5 1.5M14 4l-1.5 1.5M4 14l1.5-1.5",
);
const calendar = lineIcon(
  "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M7 14h2m3 0h2m-7 3h2",
);
function dates(days, now) {
  const months = tr(
    "қаңтар ақпан наурыз сәуір мамыр маусым шілде тамыз қыркүйек қазан қараша желтоқсан",
    "января февраля марта апреля мая июня июля августа сентября октября ноября декабря",
    "January February March April May June July August September October November December",
  ).split(" ");
  const fmt = {
    format: (date) => date.getUTCDate() + " " + months[date.getUTCMonth()],
  };
  const end = new Date(astana(now)),
    start = new Date(astana(now - (days - 1) * 86400000));
  if (days === 1) return fmt.format(end);
  return start.getUTCMonth() === end.getUTCMonth()
    ? start.getUTCDate() + "–" + fmt.format(end)
    : fmt.format(start) + " – " + fmt.format(end);
}
function summary(rows, days, now) {
  const views = rows.find(([key]) => key === "view")[1];
  const taps = rows
    .filter(([key]) => key !== "view")
    .sort((a, b) => b[1] - a[1]);
  const total = taps.reduce((sum, [, n]) => sum + n, 0);
  const count = (n) => n.toLocaleString("ru-RU");
  const labels = {
    ...events(),
    menu: tr("Мәзір", "Меню", "Menu"),
    call: tr("Қоңырау", "Звонок", "Call"),
  };
  const label = tr("Батырмалар", "Кнопки", "Buttons");
  const waves = Array.from(
    { length: 17 },
    (_, i) =>
      `<path d="M-10 ${126 + i * 4}C112 ${23 + i * 8} 213 ${239 - i * 5} 380 ${32 + i * 6}"/>`,
  ).join("");
  const metric = (pic, label, n) =>
    `<div><span>${pic}${label}</span><b class="${n > 999999 ? "long-number" : ""}">${count(n)}</b></div>`;
  return `<section class="report-main">
 <svg class="report-waves" viewBox="0 0 360 170" preserveAspectRatio="none" aria-hidden="true">${waves}</svg>
 <div class="report-time">${calendar}${dates(days, now)}</div>
 <div class="report-pair">${metric(icon("eye"), tr("Қаралым", "Просмотры", "Page views"), views)}${metric(tap, tr("Басу саны", "Нажатия", "Button taps"), total)}</div></section>
 <section class="report-actions">
 <div class="row"><h3>${label}</h3>${total ? `<div class="units" role="group" aria-label="${tr("Көрсету түрі", "Формат", "Display")}">${btn("amount", tr("Саны", "Число", "Count"))}${btn("share", "%")}</div>` : ""}</div>
 ${!total ? `<p class="report-empty">${tr("Бұл аралықта батырмалар басылмады.", "За этот период нажатий не было.", "No button taps during this period.")}</p>` : ""}
 <ol>${taps
   .map(([key, n]) => {
     const [pic, color] = channelInfo[key];
     const share = total ? (100 * n) / total : 0;
     const pct =
       n && share < 0.1
         ? "<0.1%"
         : new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }).format(
             share,
           ) + "%";
     const mark = pic.includes(".")
       ? `<img width="23" height="23" src="./assets/icons/${pic}" alt="">`
       : icon(pic);
     return `<li data-key="${key}" style="--hue:${color}"><span class="report-icon">${mark}</span>
 <div class="report-line"><span>${labels[key]}</span><b data-number="${count(n)}" data-pct="${safe(pct)}">${count(n)}</b>
 <div class="rail" aria-hidden="true"><i style="width:${share}%"></i></div></div></li>`;
   })
   .join("")}</ol></section>`;
}
export function openReport(name, getTotals, now = Date.now()) {
  const periods = [1, 7, 30];
  const d = modal(
    tr("Статистика", "Статистика", "Statistics"),
    `<div class="periods" role="group" aria-label="${tr("Мерзім", "Период", "Period")}">${[tr("Бүгін", "Сегодня", "Today"), tr("7 күн", "7 дней", "7 days"), tr("30 күн", "30 дней", "30 days")].map((v, i) => btn(periods[i], v)).join("")}</div>
 <div class="counts" role="status"></div>
 <details class="report-help"><summary>${tr("Сандар қалай есептеледі?", "Как считаются показатели?", "How are these counted?")}</summary>
 <p>${tr("Қаралым — беттің әр ашылуы. Бір адам бірнеше рет кірсе, әр кіргені саналады. Басу санына төмендегі барлық батырмалар кіреді. Пайыз әр батырманың барлық басудағы үлесін көрсетеді. Хабарламаның жіберілгені немесе қоңыраудың қосылғаны есептелмейді.", "Учитывается каждое открытие страницы и каждое нажатие. Процент показывает долю кнопки от всех нажатий. Звонки и отправка сообщений не подтверждаются.", "Every page opening and button tap counts. Percentages show each button’s share of all taps. Taps do not confirm calls or messages.")}</p></details>
 <small class="report-zone">${tr("Астана уақыты", "Время Астаны", "Astana time")} · UTC+5</small>`,
    "report",
  );
  const head = $("header", d),
    close = $("[data-act=close]", d),
    title = $("h2", head);
  close.innerHTML = icon("back");
  close.title = back();
  close.setAttribute("aria-label", back());
  head.prepend(close);
  if (name)
    title.insertAdjacentHTML("beforeend", `<small>${safe(name)}</small>`);
  const box = $(".counts", d);
  let controller,
    percent = false;
  function display(useShare) {
    percent = useShare;
    all(".units button", box).forEach((b) =>
      b.setAttribute(
        "aria-pressed",
        String(useShare === (b.dataset.act === "share")),
      ),
    );
    all("[data-number]", box).forEach(
      (b) => (b.textContent = useShare ? b.dataset.pct : b.dataset.number),
    );
  }
  box.onclick = (e) => {
    const el = e.target.closest(".units button");
    if (el) display(el.dataset.act === "share");
  };
  d.addEventListener("close", () => controller?.abort());
  async function load(days) {
    controller?.abort();
    controller = new AbortController();
    const current = controller;
    const timer = setTimeout(() => current.abort("timeout"), 12000);
    all(".periods button", d).forEach((el) => {
      el.setAttribute("aria-pressed", String(el.dataset.act === String(days)));
    });
    box.setAttribute("aria-busy", "true");
    box.innerHTML = `<div class="report-wait">${loading()}</div>`;
    try {
      const rows = await getTotals(days, current.signal);
      if (current.signal.aborted || !d.open) return;
      box.innerHTML = summary(rows, days, now);
      display(percent);
    } catch {
      if (current !== controller || !d.open) return;
      box.innerHTML = `<p>${failed()}</p>${btn("retry", retry(), "wide")}`;
      $("button", box).onclick = () => load(days);
    } finally {
      clearTimeout(timer);
      if (controller === current) box.removeAttribute("aria-busy");
    }
  }
  all(".periods button", d).forEach(
    (b) =>
      (b.onclick = () => {
        if (b.getAttribute("aria-pressed") !== "true") load(+b.dataset.act);
      }),
  );
  load(7);
  return d;
}
