import {
  bindLogo as Se,
  paint as Ie,
  palette as Te,
  unpackImages as Be,
  applyCover as je,
} from "./brand.js?v=34ad4894d01c";
/*! Icons from Microsoft Fluent UI.
    MIT License

    Copyright (c) Microsoft Corporation.

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE
WhatsApp icon from Simple Icons. */ function ze(e, n = null) {
  let t, i;
  function a() {
    (clearTimeout(t),
      history.state?.nfcGuard || history.pushState({ nfcGuard: !0 }, ""));
  }
  function o() {
    !n ||
      !window.CloseWatcher ||
      (n.classList.contains("hidden")
        ? (i?.destroy(), (i = null))
        : !i &&
          !document.querySelector("dialog[open]") &&
          ((i = new CloseWatcher()),
          (i.onclose = () => {
            ((i = null),
              document.querySelector("dialog[open]") || e(),
              setTimeout(o, 0));
          })));
  }
  n &&
    (new MutationObserver(o).observe(n, {
      attributes: !0,
      attributeFilter: ["class"],
    }),
    document.addEventListener("close", o, !0));
  for (let m of ["pointerup", "keydown", "click", "input"])
    document.addEventListener(
      m,
      (g) => {
        g.isTrusted && a();
      },
      !0,
    );
  (window.addEventListener("pagehide", () => clearTimeout(t)),
    window.addEventListener("popstate", (m) => {
      m.state?.nfcGuard ||
        (e() ? history.forward() : (t = setTimeout(a, 2400)));
    }));
}
var ce = {
  restaurant: [
    "🍽️",
    "Мәзір және баға",
    "Тағамдар мен сусындар",
    "Меню и цены",
    "Блюда и напитки",
  ],
  detailing: [
    "🚘",
    "Қызметтер мен бағалар",
    "Автожуу және күтім түрлері",
    "Услуги и цены",
    "Мойка и уход за авто",
  ],
  hotel: [
    "🛏️",
    "Бөлмелер мен бағалар",
    "Бөлме түрлері және тұру шарттары",
    "Номера и цены",
    "Типы номеров и условия проживания",
  ],
  beauty: [
    "✂️",
    "Қызметтер мен бағалар",
    "Қызмет түрлері мен портфолио",
    "Услуги и цены",
    "Виды услуг и портфолио",
  ],
  retail: [
    "🛍️",
    "Тауарлар каталогы",
    "Тауарлар мен бағалар",
    "Каталог товаров",
    "Ассортимент и цены",
  ],
  fitness: [
    "🏋️",
    "Жаттығу кестесі",
    "Жаттығулар, бағалар және портфолио",
    "Расписание тренировок",
    "Занятия, цены и портфолио",
  ],
  clinic: [
    "🩺",
    "Қабылдау және бағалар",
    "Дәрігерлер мен қызметтер",
    "Приём и цены",
    "Специалисты и услуги",
  ],
  universal: [
    "📋",
    "Қызметтер мен бағалар",
    "Ұсыныстар мен ақпарат",
    "Услуги и цены",
    "Предложения и информация",
  ],
};
function De(e, n = "kk") {
  let [t, i, a, o, m] = Object.hasOwn(ce, e) ? ce[e] : ce.universal;
  return n === "ru"
    ? { icon: t, title: o, description: m }
    : { icon: t, title: i, description: a };
}
var ue = {
    restaurant: [
      [
        "Тапсырыс берген тағамның дәмі ұнады.",
        "Мне понравился вкус заказанного блюда.",
      ],
      [
        "Мәзірден өзіме ұнайтын тағамды оңай таптым.",
        "В меню легко нашлось блюдо по моему вкусу.",
      ],
      ["Тапсырысты көп күтпедім.", "Заказ принесли быстро."],
      [
        "Қызметкерлер мәзірден таңдауға көмектесті.",
        "Сотрудники помогли выбрать блюдо из меню.",
      ],
      ["Залда отыру жайлы болды.", "В зале было приятно посидеть."],
      [
        "Тағам мен сусынның үйлесімі ұнады.",
        "Понравилось сочетание еды и напитка.",
      ],
      ["Порция көлемі көңілімнен шықты.", "Размер порции меня устроил."],
      ["Қызмет көрсету сыпайы болды.", "Обслуживание было вежливым."],
      ["Десерт дәмді болды.", "Десерт оказался вкусным."],
      [
        "Мәзірдегі бағалар түсінікті көрсетілген.",
        "Цены в меню указаны понятно.",
      ],
    ],
    detailing: [
      ["Жуғаннан кейін көлік таза болды.", "После мойки машина была чистой."],
      [
        "Салонды мұқият тазалағаны ұнады.",
        "Понравилось, как тщательно почистили салон.",
      ],
      [
        "Көлікті тапсыру және алып кету оңай болды.",
        "Машину было удобно сдать и забрать.",
      ],
      [
        "Көлікті келісілген уақытта алдым.",
        "Машину удалось забрать в согласованное время.",
      ],
      [
        "Қызмет бағасын алдын ала түсіндірді.",
        "Стоимость услуги объяснили заранее.",
      ],
      ["Әйнектер таза, із қалмаған.", "Стёкла чистые, без разводов."],
      [
        "Кузовды өңдеу нәтижесі ұнады.",
        "Понравился результат обработки кузова.",
      ],
      [
        "Ыңғайлы уақытқа оңай жазылдым.",
        "Удалось легко записаться на удобное время.",
      ],
      ["Күту орны жайлы болды.", "В зоне ожидания было удобно."],
      [
        "Маман қандай жұмыс жасалғанын түсіндірді.",
        "Мастер объяснил, какие работы выполнил.",
      ],
    ],
    hotel: [
      ["Қонақүйге жылдам тіркелдім.", "Заселение прошло быстро."],
      ["Бөлме жайлы болды.", "В номере было удобно."],
      ["Бөлменің тазалығы ұнады.", "Понравилась чистота номера."],
      ["Түнде тыныш болды.", "Ночью было тихо."],
      [
        "Қонақүйдің орналасуы маған ыңғайлы болды.",
        "Расположение отеля мне подошло.",
      ],
      ["Таңғы ас ұнады.", "Завтрак мне понравился."],
      [
        "Қызметкерлер сұрағыма тез жауап берді.",
        "Сотрудники быстро ответили на мой вопрос.",
      ],
      ["Бөлме брондау оңай болды.", "Забронировать номер было легко."],
      [
        "Бөлмеде қажет заттар болды.",
        "В номере было всё, что мне понадобилось.",
      ],
      [
        "Бағаға не кіретінін алдын ала түсіндірді.",
        "Заранее объяснили, что входит в стоимость.",
      ],
    ],
    beauty: [
      [
        "Маман қалаған нәтижемді алдын ала сұрады.",
        "Мастер заранее уточнил, какой результат мне нужен.",
      ],
      ["Алған қызметімнің нәтижесі ұнады.", "Результат услуги мне понравился."],
      [
        "Маман жұмыс барысында не істейтінін түсіндірді.",
        "В процессе мастер объяснял свои действия.",
      ],
      [
        "Өзіме ыңғайлы уақытқа жазыла алдым.",
        "Нашлось удобное для меня время.",
      ],
      [
        "Жұмыс орны жинақы әрі таза болды.",
        "Рабочее место было чистым и аккуратным.",
      ],
      [
        "Қызмет келісілген уақытта аяқталды.",
        "Услугу завершили в согласованное время.",
      ],
      [
        "Кейінгі күтім бойынша түсінікті кеңес берді.",
        "Дали понятный совет по дальнейшему уходу.",
      ],
      ["Салонда отыру жайлы болды.", "В салоне было комфортно."],
      [
        "Бағасын қызмет басталмай тұрып білдім.",
        "Стоимость была известна до начала услуги.",
      ],
      ["Маман жұмысын ұқыпты орындады.", "Мастер работал аккуратно."],
    ],
    retail: [
      ["Іздеген тауарымды таптым.", "Удалось найти нужный товар."],
      [
        "Өзіме лайық нұсқаны таңдауға ассортимент жеткілікті болды.",
        "Ассортимента хватило, чтобы выбрать подходящий вариант.",
      ],
      ["Кеңесші таңдауға көмектесті.", "Консультант помог с выбором."],
      ["Бағалар анық көрсетілген.", "Цены указаны понятно."],
      ["Төлем оңай өтті.", "Оплата прошла без затруднений."],
      ["Кассада көп күтпедім.", "На кассе долго ждать не пришлось."],
      ["Қажет бөлімді оңай таптым.", "Нужный отдел нашёлся быстро."],
      ["Алған тауарым күткеніме сай болды.", "Покупка оправдала мои ожидания."],
      ["Тапсырысты алып кету ыңғайлы болды.", "Забрать заказ было удобно."],
      [
        "Тауар туралы сұрақтарыма жауап алдым.",
        "На мои вопросы о товаре ответили.",
      ],
    ],
    fitness: [
      ["Жаттығу форматы маған ұнады.", "Мне понравился формат тренировки."],
      [
        "Қажет жаттығу жабдығы қолжетімді болды.",
        "Нужное оборудование было доступно.",
      ],
      [
        "Жаттықтырушы тапсырманы түсінікті түсіндірді.",
        "Тренер понятно объяснил упражнения.",
      ],
      [
        "Сабақ кестесінен ыңғайлы уақыт таптым.",
        "Нашлось удобное время в расписании.",
      ],
      [
        "Киім ауыстыратын бөлме ыңғайлы болды.",
        "Раздевалкой было удобно пользоваться.",
      ],
      ["Сабаққа жазылу оңай болды.", "Записаться на занятие было легко."],
      [
        "Жаттығуға орын жеткілікті болды.",
        "Для тренировки было достаточно места.",
      ],
      ["Залда тазалық сақталған.", "В зале было чисто."],
      [
        "Абонемент шарттарын түсінікті түсіндірді.",
        "Условия абонемента объяснили понятно.",
      ],
      [
        "Қызметкерлер залды бағдарлауға көмектесті.",
        "Сотрудники помогли сориентироваться в зале.",
      ],
    ],
    clinic: [
      [
        "Қабылдауға ыңғайлы уақытқа жазылдым.",
        "Удалось записаться на удобное время.",
      ],
      [
        "Тіркеу орнында сұрағыма жауап берді.",
        "На стойке регистрации ответили на мой вопрос.",
      ],
      ["Қабылдауға дер кезінде кірдім.", "На приём удалось попасть вовремя."],
      ["Мекемені оңай таптым.", "Клинику было легко найти."],
      ["Күту орны жайлы болды.", "В зоне ожидания было удобно."],
      [
        "Қызмет бағасын түсінікті түсіндірді.",
        "Стоимость услуги объяснили понятно.",
      ],
      [
        "Маманмен сөйлесу ыңғайлы болды.",
        "Общение со специалистом было комфортным.",
      ],
      ["Клиникада тазалық сақталған.", "В клинике было чисто."],
      ["Жұмыс кестесі маған ыңғайлы болды.", "График работы мне подошёл."],
      [
        "Қабылдау тәртібі алдын ала түсінікті болды.",
        "Порядок приёма был понятен заранее.",
      ],
    ],
    universal: [
      [
        "Алған қызметім көңілімнен шықты.",
        "Полученная услуга мне понравилась.",
      ],
      [
        "Қызмет нәтижесі күткеніме сай болды.",
        "Результат оправдал мои ожидания.",
      ],
      [
        "Қызметкерлермен сөйлесу ыңғайлы болды.",
        "Общение с сотрудниками было комфортным.",
      ],
      [
        "Бағасы мен шарттарын анық түсіндірді.",
        "Цену и условия объяснили ясно.",
      ],
      ["Көп күтпей қызмет алдым.", "Услугу оказали без долгого ожидания."],
      ["Мекемені табу оңай болды.", "Заведение было легко найти."],
      [
        "Алдын ала жазылу ыңғайлы болды.",
        "Предварительная запись была удобной.",
      ],
      ["Іші таза және жайлы болды.", "В помещении было чисто и комфортно."],
      ["Қажет ақпаратты оңай таптым.", "Нужную информацию было легко найти."],
      ["Өтінішіме мұқият қарады.", "К моей просьбе отнеслись внимательно."],
    ],
  },
  me = [
    ["Рақмет!", "Спасибо!"],
    ["Жақсы әсер қалды.", "Хорошее впечатление."],
    ["Тағы келер едім.", "Приду ещё."],
    ["Келгеніме ризамын.", "Визитом доволен."],
    ["Бәрі көңілімнен шықты.", "Всё понравилось."],
    ["Қайта баруды ойлаймын.", "Планирую вернуться."],
    ["Ұсына аламын.", "Могу рекомендовать."],
    ["Келгеніме өкінбедім.", "Не зря зашёл."],
    ["Жақсы жер екен.", "Приятное место."],
    ["Есіме сақтап қоямын.", "Возьму на заметку."],
  ];
function Ne(e = Math.random) {
  let n = me.map((t, i) => i);
  return n
    .slice(0, 3)
    .map(() => [
      n.splice(Math.floor(e() * n.length), 1)[0],
      Math.floor(e() * me.length),
    ]);
}
function Re(e, n, t) {
  let i = n === "ru" ? 1 : 0,
    a = Object.hasOwn(ue, e) ? ue[e] : ue.universal;
  return t.map(([o, m]) => `${a[o][i]} ${me[m][i]}`);
}
function Z(e) {
  try {
    let n = new URL(e);
    return ["http:", "https:"].includes(n.protocol) &&
      !n.username &&
      !n.password
      ? n.href
      : "";
  } catch {
    return "";
  }
}
function Pe(e) {
  let n = Z(e);
  if (!n) return "";
  let t = new URL(n);
  return t.protocol === "https:" && /(^|\.)tiktok\.com$/.test(t.hostname)
    ? n
    : "";
}
function ne(e) {
  let n = (e || "").replace(/\D/g, "");
  return /^[1-9]\d{7,14}$/.test(n) ? n : "";
}
function Oe(e, n = "") {
  let t = Z(e);
  if (!t) return {};
  let i = new URL(t);
  if (!/(^|\.)2gis\.(kz|ru|com|ae|kg|uz|by)$/.test(i.hostname)) return {};
  let a = i.pathname.split("/")[1],
    o =
      i.pathname.match(/\/firm\/(\d+)(?:\/|$)/) ||
      i.pathname.match(/\/geo\/(700\d+)(?:\/|$)/);
  if (!o || !/^[a-z0-9-]+$/i.test(a)) return { preferredUrl: t };
  let m = `/${a}/firm/${o[1]}/tab/reviews/addreview`,
    g = `https://${i.hostname}${m}`;
  return {
    preferredUrl: /Android/i.test(n)
      ? `intent://${i.hostname}${m}#Intent;scheme=https;package=ru.dublgis.dgismobile;S.browser_fallback_url=${encodeURIComponent(g)};end`
      : g,
    webReviewUrl: g,
  };
}
function xe(e) {
  if (typeof e != "string" || !e || e.length > 6e4) return [];
  try {
    let n = JSON.parse(e);
    return Array.isArray(n)
      ? n.flatMap((t) => {
          if (
            typeof t?.name != "string" ||
            !t.name.trim() ||
            !Array.isArray(t.items)
          )
            return [];
          let i = t.items.filter(
            (a) =>
              typeof a?.name == "string" &&
              a.name.trim() &&
              Number.isSafeInteger(a.price) &&
              a.price >= 0 &&
              a.price <= 999999999,
          );
          return i.length ? [{ name: t.name, items: i }] : [];
        })
      : [];
  } catch {
    return [];
  }
}
var Ue = 5,
  Fe = 9e5,
  ie = (e) => typeof e == "string" && /^menu-[a-f0-9]{32}$/.test(e),
  ve = (e) => typeof e == "string" && e.length <= Fe && Qe.test(e),
  Qe = /^data:image\/(?:webp|jpeg);base64,[a-z0-9+/]+=*$/i;
function we(e) {
  return Array.isArray(e) ? e.slice(0, Ue).filter((n) => ie(n) || ve(n)) : [];
}
var K = { LANG: "smart_nfc_user_lang_v1", THEME: "smart_nfc_user_theme_v1" };
function ye() {
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}
function He() {
  try {
    let e = window.frameElement?.draft?.theme || localStorage.getItem(K.THEME);
    if (e === "light" || e === "dark") return e;
  } catch {}
  return ye();
}
function qe() {
  try {
    let e = document.documentElement.lang;
    if (e === "ru" || e === "kk") return e;
  } catch {}
  return "kk";
}
var Ge = "smart-nfc-astana",
  ge = "nfc_universal_active_v3",
  $ = {
    type: "restaurant",
    theme: "dark",
    accent: "#D4AF37",
    logo: "",
    name: "QAZAQ COFFEE & KITCHEN",
    subtitle: "Кофехана & Мейрамхана • Астана",
    gisUrl: "https://2gis.kz/astana",
    whatsapp: "",
    bonusText:
      "2GIS-те 5 жұлдыз қойып, экранды көрсетіңіз — тегін кофе немесе 10% жеңілдік алыңыз!",
    menuUrl: "",
    wifiName: "",
    wifiPass: "",
    instagramUrl: "https://www.instagram.com/",
  };
function ke() {
  return window.location.hostname.endsWith(".pages.dev");
}
function Me() {
  return ke()
    ? (/^\/([a-z0-9_-]+)\/?$/i.exec(window.location.pathname)?.[1] ?? null)
    : null;
}
function Ve() {
  let e = new URLSearchParams(window.location.search);
  return e.has("id") || e.has("cfg")
    ? null
    : e.has("owner")
      ? "owner"
      : Me()
        ? null
        : "admin";
}
function pe() {
  let e = new URLSearchParams(window.location.search),
    n =
      Ve() === "owner"
        ? e.get("owner")
        : (e.get("id") ?? (e.has("cfg") ? null : Me()));
  return n === null
    ? "default"
    : /^[a-z0-9_-]+$/i.test(n)
      ? n.toLowerCase()
      : null;
}
function Xe(e, n = !1) {
  let t = new URL(window.location.href);
  return (
    (t.search = ""),
    (t.hash = ""),
    (ke() && ((t.pathname = n ? "/" : "/" + e), !n)) ||
      t.searchParams.set(n ? "owner" : "id", e),
    t.href
  );
}
var ae = {
  showBonus: !0,
  showRating: !0,
  showMenu: !0,
  showWifi: !0,
  showInstagram: !0,
  showTikTok: !0,
  showWhatsapp: !0,
};
function We(e) {
  l.userTheme = e;
  try {
    if (!window.frameElement?.draft) localStorage.setItem(K.THEME, e);
  } catch {}
}
function Ye(e) {
  l.lang = e === "ru" ? "ru" : "kk";
  try {
    if (!window.frameElement?.draft) localStorage.setItem(K.LANG, l.lang);
  } catch {}
}
var l = {
  config: { ...$, blocks: { ...ae } },
  lang: qe(),
  userTheme: He(),
  selectedRating: 0,
  selectedFeedbackTags: new Set(),
  editorRole: null,
  uploadedDataUrlLogo: "",
};
function Le(e) {
  return { ...ae, ...(e && typeof e == "object" ? e : {}) };
}
function Je(e) {
  return typeof e != "number"
    ? { ...ae }
    : {
        showBonus: !!(e & 1),
        showRating: !!(e & 2),
        showMenu: !!(e & 4),
        showWifi: !!(e & 8),
        showInstagram: !!(e & 16),
        showWhatsapp: !!(e & 32),
      };
}
function Ze(e) {
  return !e || typeof e != "object"
    ? {}
    : "n" in e || "t" in e
      ? {
          type: e.t === "d" ? "detailing" : "restaurant",
          theme: e.m === "l" ? "light" : "dark",
          accent: e.a || $.accent,
          logo: e.l || "",
          name: e.n || $.name,
          subtitle: e.s || "",
          gisUrl: e.g || $.gisUrl,
          whatsapp: e.w || "",
          bonusText: e.b || "",
          menuUrl: e.u || "",
          wifiName: e.wn || "",
          wifiPass: e.wp || "",
          instagramUrl: e.i || "",
          blocks: "k" in e ? Je(e.k) : { ...ae },
        }
      : { ...e, blocks: Le(e.blocks) };
}
function Ke(e) {
  let n = e.replace(/-/g, "+").replace(/_/g, "/");
  for (; n.length % 4;) n += "=";
  let t = atob(n),
    i = new Uint8Array(t.length);
  for (let a = 0; a < t.length; a++) i[a] = t.charCodeAt(a);
  return Ze(JSON.parse(new TextDecoder().decode(i)));
}
function $e(e, n) {
  let t = e === "default" ? n : { accent: n.accent };
  try {
    localStorage.setItem(`${ge}_${e}`, JSON.stringify(t));
  } catch {}
}
function _e() {
  let e = pe();
  try {
    let t =
      localStorage.getItem(`${ge}_${e}`) ||
      (e === "default" ? localStorage.getItem(ge) : null);
    if (t) {
      let i = JSON.parse(t);
      l.config = oe(i);
      return;
    }
  } catch (t) {
    console.warn("localStorage оқу қатесі:", t);
  }
  let n = new URLSearchParams(window.location.search).get("cfg");
  if (n)
    try {
      let t = Ke(n);
      l.config = oe(t);
    } catch (t) {
      console.error("URL cfg декодтау қатесі:", t);
    }
}
function oe(e) {
  return { ...$, ...e, blocks: Le(e.blocks) };
}
var Ae = {
  kk: {
    bonusBadge: "Арнайы ұсыныс",
    rateTitle: "Қызметті бағалаңыз",
    rateSub: "Сіздің пікіріңіз бізге күн сайын жақсаруға көмектеседі",
    pickStar: "Жұлдызшаны таңдаңыз ↑",
    yourRatingLow: (e) => `Сіздің бағаңыз: ${e} ★ (Пікір жазу үшін басыңыз)`,
    yourRatingHigh: (e) => `Керемет! Сіздің бағаңыз: ${e} ★`,
    modalRatingLow: (e) => `Таңдалған баға: ${e} ★`,
    modalRatingHigh: (e) => `Бағаңыз: ${e} ★`,
    modalReviewTitle: "Қызметті бағалау",
    modalReviewSub: "Пікіріңіз біз үшін өте маңызды",
    lowTitle: "Қызметімізді жақсартуға көмектесіңіз",
    lowSub: "Пікіріңізді WhatsApp арқылы жібере аласыз.",
    tags: ["Қызмет көрсету", "Сапа", "Тазалық", "Күту уақыты"],
    msgPlaceholder: "Ұсынысыңызды немесе ескертуіңізді осында жазыңыз...",
    waBtn: "WhatsApp арқылы жіберу",
    waCardTitle: "WhatsApp",
    waCardDesc: "Чатты ашу",
    waGreeting: (e, n) =>
      `Сәлеметсіз бе! "${e}" мекемесіне кері байланыс${n ? ` (${n}★)` : ""}:`,
    waCategory: "Санаты",
    waDefaultMsg: "Қызмет көрсету бойынша ескертуім бар.",
    copyReview: "Көшіру",
    gisBtn: "2GIS-те пікір қалдыру",
    gisWebBtn: "Браузерде ашу",
    copiedBtn: "Көшірілді! ✓",
    copiedToast: "Көшірілді! ✓",
    wifiTitle: "Wi-Fi-ға қосылу",
    wifiSub: (e) => `Тегін интернет • ${e}`,
    wifiNoPass: "Құпиясөзсіз",
    wifiQrHint: "Камерамен QR-кодты сканерлеңіз немесе құпиясөзді көшіріңіз",
    wifiSsidLabel: "Желі атауы (Wi-Fi):",
    wifiPwdLabel: "Құпиясөз:",
    wifiCopyBtn: "Құпиясөзді көшіру",
    igTitle: "Instagram парақшамыз",
    igDesc: "Жаңалықтар, акциялар және фотолар",
  },
  ru: {
    bonusBadge: "Специальное предложение",
    rateTitle: "Оцените сервис",
    rateSub: "Ваш отзыв помогает нам становиться лучше каждый день",
    pickStar: "Выберите оценку ↑",
    yourRatingLow: (e) => `Ваша оценка: ${e} ★ (Нажмите, чтобы написать отзыв)`,
    yourRatingHigh: (e) => `Отлично! Ваша оценка: ${e} ★`,
    modalRatingLow: (e) => `Выбранная оценка: ${e} ★`,
    modalRatingHigh: (e) => `Ваша оценка: ${e} ★`,
    modalReviewTitle: "Оценка качества",
    modalReviewSub: "Ваше мнение очень важно для нас",
    lowTitle: "Помогите нам улучшить сервис",
    lowSub: "Вы можете отправить отзыв в WhatsApp.",
    tags: ["Обслуживание", "Качество", "Чистота", "Время ожидания"],
    msgPlaceholder: "Напишите здесь ваше пожелание или замечание...",
    waBtn: "Отправить в WhatsApp",
    waCardTitle: "WhatsApp",
    waCardDesc: "Открыть чат",
    waGreeting: (e, n) =>
      `Здравствуйте! Обратная связь по заведению "${e}"${n ? ` (${n}★)` : ""}:`,
    waCategory: "Категория",
    waDefaultMsg: "Есть замечание по качеству обслуживания.",
    copyReview: "Копировать",
    gisBtn: "Оставить отзыв в 2GIS",
    gisWebBtn: "Открыть в браузере",
    copiedBtn: "Скопировано! ✓",
    copiedToast: "Скопировано! ✓",
    wifiTitle: "Подключиться к Wi-Fi",
    wifiSub: (e) => `Бесплатный интернет • ${e}`,
    wifiNoPass: "Без пароля",
    wifiQrHint: "Отсканируйте QR-код камерой или скопируйте пароль",
    wifiSsidLabel: "Название сети (Wi-Fi):",
    wifiPwdLabel: "Пароль:",
    wifiCopyBtn: "Скопировать пароль",
    igTitle: "Наш Instagram",
    igDesc: "Новости, акции и фотографии",
  },
};
function j() {
  return Ae[l.lang] || Ae.kk;
}
function Ee(e, n) {
  let t = (e || "#D4AF37").replace("#", "");
  if (t.length !== 6) return `rgba(212, 175, 55, ${n})`;
  let [i, a, o] = [0, 2, 4].map((m) => parseInt(t.substring(m, m + 2), 16));
  return `rgba(${i}, ${a}, ${o}, ${n})`;
}
function et(e) {
  let n = (e || "#D4AF37").replace("#", "");
  if (n.length !== 6) return "#09090B";
  let [t, i, a] = [0, 2, 4].map((o) => parseInt(n.substring(o, o + 2), 16));
  return (0.299 * t + 0.587 * i + 0.114 * a) / 255 > 0.6
    ? "#09090B"
    : "#FFFFFF";
}
function tt(e) {
  let n = (e || "МЕКЕМЕ АТАУЫ").trim(),
    t = n.split(/\s+/).filter(Boolean);
  return t.length <= 1
    ? { main: n, sub: "" }
    : { main: t[0], sub: t.slice(1).join(" ") };
}
function Ce(e, n) {
  let t = document.documentElement,
    i = e === "light" ? "light" : "dark";
  t.setAttribute("data-theme", i);
  let a = /^#[0-9A-Fa-f]{6}$/.test(n) ? n : "#D4AF37";
  (t.style.setProperty("--accent", a),
    t.style.setProperty("--accent-soft", Ee(a, i === "light" ? 0.12 : 0.15)),
    t.style.setProperty("--accent-border", Ee(a, 0.42)),
    t.style.setProperty("--accent-contrast", et(a)));
  let o = document.getElementById("public-theme-toggle-btn");
  o && (o.textContent = i === "light" ? "🌙" : "☀️");
}
function re(e) {
  let n = document.getElementById("toast-notification");
  ((n.textContent = e),
    n.classList.remove("hidden"),
    clearTimeout(window._toastTimer),
    (window._toastTimer = setTimeout(() => n.classList.add("hidden"), 2400)));
}
function se(e, n, t) {
  let i = j(),
    a = () => {
      (re(i.copiedToast), n?.());
    },
    o = () => {
      let m = document.createElement("textarea");
      ((m.value = e),
        (m.style.cssText = "position:fixed;opacity:0;"),
        (document.querySelector("dialog[open]") || document.body).appendChild(
          m,
        ),
        m.select());
      let g = !1;
      try {
        g = document.execCommand("copy");
      } catch {
      } finally {
        m.remove();
      }
      g ? a() : t?.();
    };
  if (navigator.clipboard?.writeText)
    try {
      navigator.clipboard.writeText(e).then(a, o);
    } catch {
      o();
    }
  else o();
}
function nt(e) {
  let n = (e || "NFC").trim().split(/\s+/).filter(Boolean);
  return n.length >= 2
    ? (n[0][0] + n[1][0]).toUpperCase()
    : (n[0] || "NF").substring(0, 2).toUpperCase();
}
function it() {
  let e = l.lang === "ru";
  document.documentElement.lang = e ? "ru" : "kk";
  let n = document.getElementById("lang-kk-btn"),
    t = document.getElementById("lang-ru-btn");
  (n.setAttribute("aria-pressed", String(!e)),
    t.setAttribute("aria-pressed", String(e)));
}
function at() {
  let e = document.getElementById("quick-tags-container");
  if (!e) return;
  let n = j();
  ((e.innerHTML = ""),
    n.tags.forEach((t) => {
      let i = document.createElement("button");
      ((i.type = "button"), (i.dataset.tag = t));
      let a = l.selectedFeedbackTags.has(t);
      ((i.className = `quick-tag-btn text-xs font-medium px-3 py-1.5 rounded-xl border transition ${a ? "accent-soft-bg accent-text" : ""}`),
        (i.style.borderColor = "var(--modal-border)"),
        a || (i.style.color = "var(--modal-sub)"),
        (i.textContent = t),
        i.addEventListener("click", () => {
          let o = l.selectedFeedbackTags.has(t);
          (o ? l.selectedFeedbackTags.delete(t) : l.selectedFeedbackTags.add(t),
            i.classList.toggle("accent-soft-bg", !o),
            i.classList.toggle("accent-text", !o),
            (i.style.color = o ? "var(--modal-sub)" : ""));
        }),
        e.appendChild(i));
    }));
}
function le() {
  let e = l.config,
    n = e.blocks || {},
    t = j(),
    i = l.userTheme || e.theme || "dark";
  (Ce(i, e.accent), it());
  let a = De(e.type, l.lang);
  document.title = `${e.name} — Smart NFC`;
  let o = document.getElementById("ui-logo-img"),
    m = document.getElementById("ui-logo-monogram");
  m.textContent = nt(e.name);
  const g = Be(e.logo);
  (je(document.querySelector(".header-backdrop"), g.cover),
    Se(o, g.logo.trim(), (A, F) => {
      (o.classList.toggle("hidden", !A),
        m.classList.toggle("hidden", A),
        Ie(document.documentElement, Te(e.type, e.accent, F, i === "light")));
    }));
  let b = tt(e.name);
  document.getElementById("ui-name").textContent = b.main;
  let f = document.getElementById("ui-name-sub");
  (b.sub
    ? ((f.textContent = b.sub), f.classList.remove("hidden"))
    : f.classList.add("hidden"),
    (document.getElementById("ui-subtitle").textContent = e.subtitle || ""));
  let s = n.showBonus !== !1 && !!e.bonusText?.trim(),
    h = n.showRating !== !1;
  if (
    ((document.getElementById("ui-bonus-badge").textContent = t.bonusBadge),
    (document.getElementById("ui-bonus-text").textContent = e.bonusText || ""),
    document.getElementById("ui-bonus-card").classList.toggle("hidden", !s),
    document.getElementById("ui-rating-card").classList.toggle("hidden", !h),
    document
      .getElementById("ui-feedback-card")
      .classList.toggle("hidden", !h && !s),
    (document.getElementById("ui-rate-title").textContent = t.rateTitle),
    (document.getElementById("ui-rate-sub").textContent = t.rateSub),
    l.selectedRating > 0)
  ) {
    let A = l.selectedRating <= 3;
    ((document.getElementById("rating-status").textContent = A
      ? t.yourRatingLow(l.selectedRating)
      : t.yourRatingHigh(l.selectedRating)),
      (document.getElementById("modal-rating-status").textContent = A
        ? t.modalRatingLow(l.selectedRating)
        : t.modalRatingHigh(l.selectedRating)));
  } else document.getElementById("rating-status").textContent = t.pickStar;
  ((document.getElementById("modal-review-title").textContent =
    t.modalReviewTitle),
    (document.getElementById("modal-review-sub").textContent =
      t.modalReviewSub),
    (document.getElementById("ui-low-title").textContent = t.lowTitle),
    (document.getElementById("ui-low-sub").textContent = t.lowSub),
    (document.getElementById("private-message-input").placeholder =
      t.msgPlaceholder),
    (document.getElementById("ui-wa-btn-text").textContent = t.waBtn),
    (document.getElementById("ui-wa-card-title").textContent = t.waCardTitle),
    (document.getElementById("ui-wa-card-desc").textContent = t.waCardDesc),
    (document.getElementById("ui-gis-btn-text").textContent = t.gisBtn));
  let w = document.getElementById("action-menu-btn"),
    E = !!(
      (typeof e.menuText == "string" && e.menuText.trim()) ||
      J ||
      we(e.menuImages).length ||
      xe(e.menuCatalog).length
    ),
    R = Z(e.menuUrl);
  w.classList.toggle("hidden", n.showMenu === !1 || !(E || R));
  let T = document.getElementById("ui-gis-btn"),
    { preferredUrl: U, webReviewUrl: v } = Oe(e.gisUrl, navigator.userAgent);
  (U ? (T.href = U) : T.removeAttribute("href"),
    T.classList.toggle("hidden", !U));
  let M = document.getElementById("gis-direct-link");
  ((M.textContent =
    l.lang === "ru" ? "Оставить отзыв в 2ГИС" : "2GIS-те пікір қалдыру"),
    M.classList.toggle("hidden", !U));
  let y = document.getElementById("ui-gis-web-btn");
  (v ? (y.href = v) : y.removeAttribute("href"),
    y.classList.toggle(
      "hidden",
      !v || !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent),
    ),
    (y.textContent = t.gisWebBtn),
    (document.getElementById("send-wa-feedback-btn").disabled = !ne(
      e.whatsapp,
    )),
    (document.getElementById("ui-menu-title").textContent = a.title),
    (document.getElementById("ui-menu-desc").textContent = a.description),
    (document.getElementById("ui-wifi-title").textContent = t.wifiTitle),
    (document.getElementById("modal-wifi-title").innerHTML =
      `<span>📶</span> ${t.wifiTitle}`),
    (document.getElementById("modal-wifi-qr-hint").textContent = t.wifiQrHint),
    (document.getElementById("modal-wifi-ssid-label").textContent =
      t.wifiSsidLabel),
    (document.getElementById("modal-wifi-pwd-label").textContent =
      t.wifiPwdLabel),
    (document.getElementById("copy-wifi-pwd-btn").textContent = t.wifiCopyBtn));
  let X = document.getElementById("action-wifi-btn");
  (n.showWifi !== !1 && e.wifiName?.trim()
    ? (X.classList.remove("hidden"),
      (document.getElementById("ui-wifi-sub").textContent = t.wifiSub(
        e.wifiName,
      )),
      (document.getElementById("modal-wifi-ssid").textContent = e.wifiName),
      (document.getElementById("modal-wifi-pwd").textContent =
        e.wifiPass || t.wifiNoPass))
    : X.classList.add("hidden"),
    (document.getElementById("ui-ig-title").textContent = t.igTitle),
    (document.getElementById("ui-ig-desc").textContent = t.igDesc));
  let x = document.getElementById("action-ig-btn"),
    z = Z(e.instagramUrl);
  n.showInstagram !== !1 && z
    ? (x.classList.remove("hidden"), (x.href = z))
    : x.classList.add("hidden");
  let B = document.getElementById("action-tiktok-btn"),
    C = n.showTikTok !== !1 ? Pe(e.tiktokUrl) : "";
  (B.classList.toggle("hidden", !C),
    C ? (B.href = C) : B.removeAttribute("href"),
    (document.getElementById("ui-tiktok-title").textContent =
      l.lang === "ru" ? "Наш TikTok" : "TikTok парақшамыз"));
  let L = document.getElementById("action-wa-btn"),
    ee = ne(e.whatsapp);
  n.showWhatsapp !== !1 && ee
    ? ((L.href = "https://wa.me/" + ee), L.classList.remove("hidden"))
    : (L.removeAttribute("href"), L.classList.add("hidden"));
  for (let A of document.querySelectorAll(".action-group"))
    A.classList.toggle("hidden", !A.querySelector(":scope > :not(.hidden)"));
  let W = [
      ["business-info-address", e.address],
      ["business-info-hours", e.businessHours],
      ["business-info-note", e.infoNote],
    ],
    P = !1;
  for (let [A, F] of W) {
    let D = typeof F == "string" ? F.trim() : "",
      q = document.getElementById(A),
      te = q.lastElementChild || q;
    ((te.textContent = D), q.classList.toggle("hidden", !D), P || (P = !!D));
  }
  let H = document.getElementById("business-info");
  (H.setAttribute(
    "aria-label",
    l.lang === "ru" ? "О заведении" : "Мекеме туралы",
  ),
    H.classList.toggle("hidden", !P),
    at(),
    rt(T),
    ct(e));
}
var G;
function ot() {
  G = Ne();
  try {
    let e = "smart-nfc-review-templates:" + location.pathname + location.search;
    (sessionStorage.getItem(e) === JSON.stringify(G) &&
      (G[0][1] = (G[0][1] + 1) % 10),
      sessionStorage.setItem(e, JSON.stringify(G)));
  } catch {}
}
function rt(e) {
  let n = document.getElementById("ui-high-sub");
  ((n.textContent = ""), G || ot());
  let t = document.getElementById("templates-container"),
    i = j();
  t.replaceChildren();
  let a = Re(l.config.type, l.lang, G),
    o = !1;
  function m(g, b) {
    if (o || !g) return;
    n.textContent = "";
    let f = e.getAttribute("href");
    ((o = !0),
      se(
        g,
        () => {
          ((o = !1),
            b && (b.textContent = i.copiedBtn),
            f && window.location.assign(f));
        },
        () => {
          ((o = !1),
            (n.textContent =
              l.lang === "ru"
                ? "Копирование недоступно. Разрешите доступ к буферу обмена или скопируйте текст вручную."
                : "Көшіру мүмкін болмады. Браузерде көшіруге рұқсат беріңіз немесе мәтінді қолмен көшіріңіз."));
        },
      ));
  }
  e.onclick = null;
  for (let g of a) {
    let b = document.createElement("div");
    b.className = "review-template themed-input";
    let f = document.createElement("p");
    f.textContent = g;
    let s = document.createElement("button");
    ((s.type = "button"), (s.className = "menu-editor-button"));
    let h = document.createElement("span");
    ((h.textContent = i.copyReview),
      (s.title = i.copyReview),
      s.append(h),
      s.setAttribute("aria-label", i.gisBtn + " — " + g),
      (b.onclick = (w) => {
        let E = window.getSelection();
        (w.target === f && E?.toString() && E.containsNode(f, !0)) || m(g, h);
      }),
      b.append(f, s),
      t.append(b));
  }
}
const d = (e) => document.getElementById(e),
  p = (e, n) => (l.lang === "ru" ? n : e),
  st = {
    share: "M12 15V3m-5 5 5-5 5 5M5 11H3v10h18V11h-2",
    sun: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
    moon: "M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z",
    menu: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14M6 9l2 .2M6 13l2 .2M16 9l2-.2M16 13l2-.2",
    wifi: "M2 8q10-9 20 0M5.5 12q6.5-6 13 0M9 16q3-3 6 0M12 20v-.3",
    gift: "M3 9h18v4H3zM5 13v8h14v-8M12 9v12m0-12C1 9 6-4 12 9c6-13 11 0 0 0",
    pin: "M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",
    time: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2",
    lock: "M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 5v2",
    close: "M6 6l12 12M18 6 6 18",
    next: "M9 5l7 7-7 7",
    prev: "M15 5l-7 7 7 7",
    expand: "M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",
    shrink: "M4 9h5V4m6 0v5h5M9 20v-5H4m16 0h-5v5",
    plus: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6M7 10h6m-3-3v6",
    minus: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6M7 10h6",
  };
function _(e) {
  return (
    '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="' +
    st[e] +
    '"/></svg>'
  );
}
function V(e, n, t) {
  ((e.innerHTML = _(n)), (e.title = t), e.setAttribute("aria-label", t));
}
let J = !1;
function lt(e) {
  J = e === "demo";
  const n = document.querySelector(".header-backdrop"),
    t = Array.from(
      { length: 19 },
      (i, a) =>
        '<path d="M-10 ' +
        (70 + a * 6) +
        " Q105 " +
        (265 - a * 3) +
        " 241 " +
        (174 + a * 3) +
        " T510 " +
        (60 + a * 6) +
        '"/>',
    ).join("");
  (n.insertAdjacentHTML(
    "afterbegin",
    '<svg class="waves" aria-hidden="true" viewBox="0 0 460 280" preserveAspectRatio="none">' +
      t +
      "</svg>",
  ),
    d("rating-intro").prepend(document.querySelector(".gis-mark")),
    d("action-menu-btn")
      .querySelector(".w-10")
      .insertAdjacentHTML("afterbegin", _("menu")),
    (d("action-wifi-btn").querySelector(".w-10").innerHTML = _("wifi")));
  for (const [i, a] of [
    ["ui-bonus-card", "gift"],
    ["business-info-address", "pin"],
    ["business-info-hours", "time"],
  ])
    d(i).firstElementChild.innerHTML = _(a);
  if (
    ((d("security-lock-trigger").innerHTML = _("lock")),
    (d("share-card").onclick = async () => {
      const i = location.href;
      if (navigator.share)
        try {
          await navigator.share({ title: l.config.name, url: i });
          return;
        } catch (a) {
          if (a.name === "AbortError") return;
        }
      se(i, null, () => window.prompt(p("Сілтеме", "Ссылка"), i));
    }),
    J)
  ) {
    n.querySelector(".header-controls").insertAdjacentHTML(
      "afterbegin",
      '<span class="demo-tag">DEMO</span>',
    );
    for (const i of [
      "ui-gis-btn",
      "ui-gis-web-btn",
      "send-wa-feedback-btn",
      "templates-container",
      "action-wa-btn",
      "action-ig-btn",
      "action-tiktok-btn",
    ])
      d(i).addEventListener(
        "click",
        (a) => {
          (a.preventDefault(),
            a.stopImmediatePropagation(),
            re(
              p(
                "Демо режимі · Хабарлама жіберілмейді",
                "Деморежим · Отправка отключена",
              ),
            ));
        },
        !0,
      );
  }
  for (const i of ["review-modal", "wifi-modal", "sample-menu-modal"]) {
    const a = d(i);
    (a.setAttribute("role", "dialog"),
      a.setAttribute("aria-modal", "true"),
      a.addEventListener("keydown", (o) => {
        if (
          (o.key === "Escape" &&
            i !== "review-modal" &&
            (o.stopPropagation(), a.querySelector("[data-close]").click()),
          o.key !== "Tab")
        )
          return;
        const m = [
            ...a.querySelectorAll(
              "button:enabled,a[href],input,textarea,summary",
            ),
          ].filter((f) => f.getClientRects().length),
          g = m[0],
          b = m.at(-1);
        (o.shiftKey
          ? document.activeElement === g
          : document.activeElement === b) &&
          (o.preventDefault(), (o.shiftKey ? b : g).focus());
      }),
      new MutationObserver((o) => {
        a.classList.contains("hidden") ||
          a.classList.contains("closing") ||
          !o.some((m) => m.oldValue?.split(" ").includes("hidden")) ||
          ((document.body.style.overflow = "hidden"),
          a.querySelector("[data-close]").focus({ preventScroll: !0 }));
      }).observe(a, {
        attributes: !0,
        attributeOldValue: !0,
        attributeFilter: ["class"],
      }));
  }
}
function dt(e) {
  e.id === "sample-menu-modal" && e.dispatchEvent(new Event("menu-dismissed"));
  const n = {
    "sample-menu-modal": "action-menu-btn",
    "wifi-modal": "action-wifi-btn",
    "review-modal": "gis-direct-link",
  }[e.id];
  d(n)?.focus({ preventScroll: !0 });
}
function ct(e) {
  (V(
    d("public-theme-toggle-btn"),
    l.userTheme === "light" ? "moon" : "sun",
    p("Теманы ауыстыру", "Сменить тему"),
  ),
    V(d("share-card"), "share", p("Бөлісу", "Поделиться")));
  for (const n of document.querySelectorAll("[data-close]"))
    V(n, "close", p("Жабу", "Закрыть"));
  if (
    ((d("ui-ig-title").textContent = "Instagram"),
    (d("ui-tiktok-title").textContent = "TikTok"),
    (d("ui-wifi-title").textContent = "Wi-Fi"),
    (d("ui-wifi-sub").textContent = e.wifiName || ""),
    (d("modal-wifi-title").textContent = j().wifiTitle),
    d("wifi-modal").setAttribute("aria-labelledby", "modal-wifi-title"),
    (d("copy-wifi-pwd-btn").hidden = !e.wifiPass),
    (d("ui-menu-title").textContent =
      e.type === "restaurant"
        ? p("Мәзір", "Меню")
        : d("ui-menu-title").textContent),
    (d("ui-rate-sub").textContent = p(
      "Жұлдызшаны таңдаңыз",
      "Выберите оценку",
    )),
    e.whatsapp || (d("send-wa-feedback-btn").disabled = !0),
    J)
  )
    for (const n of [
      "ui-gis-btn",
      "ui-gis-web-btn",
      "action-wa-btn",
      "action-ig-btn",
      "action-tiktok-btn",
    ])
      d(n).href = "#demo";
}
function ut() {
  const e = d("sample-menu-modal"),
    n = d("menu-list"),
    t = d("menu-catalog"),
    i = d("menu-gallery"),
    a = d("menu-image-viewport"),
    o = d("menu-image"),
    m = d("menu-prev"),
    g = d("menu-next"),
    b = d("menu-zoom"),
    f = d("menu-expand"),
    s = d("menu-tabs"),
    h = d("menu-list-tab"),
    w = d("menu-photo-tab"),
    E = d("menu-image-status"),
    R = d("menu-retry"),
    T = d("menu-dots"),
    U = new Map(),
    v = new Map();
  let M = [],
    y = 0,
    X,
    x = 1,
    z = 0,
    B = 0,
    C,
    L;
  function ee(r) {
    if ((t.replaceChildren(), !r.length)) return;
    const c = document.createElement("input"),
      u = document.createElement("p");
    ((c.type = "search"),
      (c.placeholder = p("Атауы бойынша іздеу", "Поиск по названию")),
      c.setAttribute("aria-label", c.placeholder),
      (u.textContent = p("Ештеңе табылмады", "Ничего не найдено")),
      (u.hidden = !0),
      u.setAttribute("role", "status"),
      t.append(c, u));
    const k = r.map((S) => {
      const O = document.createElement("details"),
        N = document.createElement("summary"),
        Q = document.createElement("ul");
      ((N.textContent = S.name), (N.className = "menu-category-summary"));
      for (const I of S.items) {
        const Y = document.createElement("li"),
          he = document.createElement("span"),
          fe = document.createElement("span");
        ((he.textContent = I.name),
          (fe.textContent =
            String(I.price).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₸"),
          Y.append(he, fe),
          Q.append(Y));
        if (I.available === false) fe.textContent = p("Жоқ", "Нет в наличии");
        if (typeof I.desc === "string") {
          const desc = document.createElement("small");
          desc.style.display = "block";
          desc.textContent = I.desc;
          he.append(desc);
        }
        if (I.photo && Z(I.photo)) {
          const photo = new Image(64, 64);
          photo.loading = "lazy";
          photo.alt = "";
          photo.style.cssText =
            "object-fit:cover;border-radius:10px;margin-bottom:6px";
          photo.onerror = () => photo.remove();
          photo.src = Z(I.photo);
          he.prepend(photo);
        }
      }
      return (O.append(N, Q), t.append(O), O);
    });
    ((k[0].open = !0),
      (c.oninput = () => {
        const S = c.value.trim().toLowerCase();
        let O = !1;
        for (const N of k) {
          const Q = N.firstChild.textContent.toLowerCase().includes(S);
          let I = !1;
          for (const Y of N.lastChild.children)
            ((Y.hidden =
              !Q && !Y.firstChild.textContent.toLowerCase().includes(S)),
              I || (I = !Y.hidden));
          ((N.hidden = !I), (N.open = S ? I : N === k[0]), O || (O = I));
        }
        u.hidden = O;
      }));
  }
  function W() {
    const r = e.classList.contains("full");
    (V(
      f,
      r ? "shrink" : "expand",
      r ? p("Қалыпты көрініс", "Свернуть") : p("Толық экран", "На весь экран"),
    ),
      V(
        b,
        x > 1 ? "minus" : "plus",
        x > 1
          ? p("Бастапқы өлшем", "Исходный размер")
          : p("Үлкейту", "Увеличить"),
      ));
  }
  function P() {
    const r = Math.min(
        a.clientWidth / o.naturalWidth,
        a.clientHeight / o.naturalHeight,
      ),
      c = Math.max(0, (o.naturalWidth * r * x - a.clientWidth) / 2) || 0,
      u = Math.max(0, (o.naturalHeight * r * x - a.clientHeight) / 2) || 0;
    ((z = Math.max(-c, Math.min(z, c))),
      (B = Math.max(-u, Math.min(B, u))),
      (o.style.transform =
        "translate3d(" + z + "px," + B + "px,0) scale(" + x + ")"));
  }
  function H() {
    (v.clear(), (C = L = null), (x = 1), (z = B = 0), P(), W());
  }
  function A(r = 0, c = 0) {
    if (x > 1) return H();
    ((x = 2.4), (z = -r * (x - 1)), (B = -c * (x - 1)), P(), W());
  }
  ((b.onclick = () => A()),
    (f.onclick = () => {
      (e.classList.toggle("full"), H());
    }),
    new ResizeObserver(() => {
      i.hidden || P();
    }).observe(a));
  function F() {
    (X?.abort(), (X = null));
  }
  async function D(r) {
    if (r < 0 || r >= M.length) return;
    (F(), (y = r), H());
    const c = (X = new AbortController()),
      u = M[r];
    ((m.disabled = !r),
      (g.disabled = r === M.length - 1),
      (b.disabled = R.hidden = !0),
      (d("menu-page").textContent = y + 1 + " / " + M.length),
      [...T.children].forEach((k, S) =>
        k.setAttribute("aria-current", String(S === y)),
      ),
      E.classList.add("loading"),
      (E.textContent = p("Жүктелуде…", "Загрузка…")),
      (o.style.visibility = "hidden"),
      (o.alt = p(y + 1 + "-бет", "Страница " + (y + 1))));
    try {
      const k = ie(u)
        ? U.get(u) ||
          (await pt(window.frameElement?.businessId || pe(), u, c.signal))
        : u;
      if (c.signal.aborted || ((o.src = k), await o.decode(), c.signal.aborted))
        return;
      (ie(u) && U.set(u, k),
        (E.textContent = ""),
        (o.style.visibility = "visible"),
        (b.disabled = !1),
        P());
    } catch {
      if (c.signal.aborted) return;
      (U.delete(u),
        (R.hidden = !1),
        (E.textContent = p("Сурет ашылмады", "Не удалось открыть фото")));
    } finally {
      c.signal.aborted || E.classList.remove("loading");
    }
  }
  ((R.onclick = () => D(y)),
    (m.onclick = () => D(y - 1)),
    (g.onclick = () => D(y + 1)),
    e.addEventListener("keydown", (r) => {
      i.hidden ||
        (r.key === "ArrowLeft" && m.click(),
        r.key === "ArrowRight" && g.click(),
        (r.key === "+" || r.key === "=") && b.click(),
        r.key === "-" && H());
    }));
  function q() {
    const [r, c] = v.values(),
      u = a.getBoundingClientRect();
    return {
      x: (r.clientX + (c || r).clientX - u.left - u.right) / 2,
      y: (r.clientY + (c || r).clientY - u.top - u.bottom) / 2,
      distance: c
        ? Math.hypot(r.clientX - c.clientX, r.clientY - c.clientY)
        : 0,
    };
  }
  function te() {
    C = { ...q(), scale: x, dx: z, dy: B, multi: v.size > 1 };
  }
  ((a.onpointerdown = (r) => {
    r.target === R ||
      r.button !== 0 ||
      v.size >= 2 ||
      (a.setPointerCapture(r.pointerId), v.set(r.pointerId, r), te());
  }),
    (a.onpointermove = (r) => {
      if (!v.has(r.pointerId) || b.disabled) return;
      v.set(r.pointerId, r);
      const c = q(),
        u = C;
      (u.distance &&
        (x = Math.max(1, Math.min(5, (u.scale * c.distance) / u.distance))),
        !(x === 1 && !u.distance) &&
          ((z = c.x + ((u.dx - u.x) * x) / u.scale),
          (B = c.y + ((u.dy - u.y) * x) / u.scale),
          P()));
    }),
    (a.onpointercancel = () => {
      (v.clear(), (C = L = null), W());
    }),
    (a.onpointerup = (r) => {
      if (!v.has(r.pointerId)) return;
      v.set(r.pointerId, r);
      const c = q(),
        u = c.x - C.x,
        k = c.y - C.y;
      if ((v.delete(r.pointerId), v.size)) {
        (te(), (C.multi = !0), (L = null));
        return;
      }
      if ((W(), !C.multi)) {
        if (x === 1 && Math.abs(u) > 48 && Math.abs(u) > 1.4 * Math.abs(k))
          return D(y + (u < 0 ? 1 : -1));
        Math.hypot(u, k) > 9 ||
          b.disabled ||
          (L &&
          r.timeStamp - L.time < 320 &&
          Math.hypot(c.x - L.x, c.y - L.y) < 28
            ? (A(c.x, c.y), (L = null))
            : (L = { ...c, time: r.timeStamp }));
      }
    }));
  function de(r) {
    ((n.hidden = r),
      (i.hidden = !r),
      w.setAttribute("aria-pressed", String(r)),
      h.setAttribute("aria-pressed", String(!r)),
      (f.hidden = !r),
      f.classList.remove("hidden"),
      r ? D(y) : (F(), e.classList.remove("full")));
  }
  ((h.onclick = () => de(!1)),
    (w.onclick = () => {
      i.hidden && de(!0);
    }),
    e.addEventListener("menu-dismissed", () => {
      (F(), e.classList.remove("full"), o.removeAttribute("src"), v.clear());
    }),
    (d("action-menu-btn").onclick = () => {
      const r = l.config,
        c = Z(r.menuUrl),
        u = typeof r.menuText == "string" ? r.menuText.trim() : "",
        k = xe(r.menuCatalog);
      if (
        ((M = J ? r.demoPages : we(r.menuImages)), !u && !M.length && !k.length)
      ) {
        c && window.open(c, "_blank", "noopener,noreferrer");
        return;
      }
      ((y = 0),
        (d("sample-menu-title").textContent = d("ui-menu-title").textContent),
        ee(k),
        (d("menu-text").textContent = u));
      const S = d("menu-external-link");
      ((S.href = c || "#"),
        (S.hidden = !c),
        (S.textContent = p("Сілтемені ашу ↗", "Открыть ссылку ↗")));
      const O = !!(u || k.length || c);
      ((s.hidden = !M.length || !O),
        (h.textContent = p("Тізім", "Список")),
        (w.textContent = p("Суреттер", "Фото") + " · " + M.length),
        V(m, "prev", p("Алдыңғы бет", "Предыдущая страница")),
        V(g, "next", p("Келесі бет", "Следующая страница")),
        (R.textContent = p("Қайталау", "Повторить")),
        T.replaceChildren(),
        (m.hidden = g.hidden = T.hidden = M.length < 2),
        M.length > 1 &&
          M.forEach((N, Q) => {
            const I = document.createElement("button");
            (I.setAttribute(
              "aria-label",
              p(Q + 1 + "-бет", "Страница " + (Q + 1)),
            ),
              (I.onclick = () => D(Q)),
              T.append(I));
          }),
        e.classList.remove("hidden"),
        de(!!M.length && !u && !k.length),
        (n.scrollTop = 0));
    }));
}
var mt = `<style>:root{--ink:#103b34;--gold:#e0bf82;--page-bg:#081816;--shell-bg:#0e1c1b;--card-bg:#182927;--card-hover:#203633;--input-bg:#0d201e;--text-secondary:#aec1bc;--text-muted:#94aaa5;--modal-sub:#b9cac7;--brand:#b3dfcf;--button:#bee5d7;--on-button:#113b32}
:root[data-theme=light]{--page-bg:#e6ebe7;--shell-bg:#f5f6f2;--card-hover:#fafbf7;--text-primary:#122d29;--text-secondary:#566d66;--text-muted:#60746d;--input-bg:#f3f6f4;--brand:#11594b;--button:#104d41;--on-button:white}
body{background:var(--page-bg)}
.app-shell{max-width:490px;min-height:100dvh}
.header-backdrop{isolation:isolate;overflow:hidden;padding:14px 18px 44px;background:var(--hero,#103b34);color:#fffdf6;border:none;border-radius:0}
.header-backdrop.photo-cover{background:linear-gradient(#0008,#000a),var(--cover) center/cover no-repeat,var(--hero)}.photo-cover .waves{display:none}.photo-cover #ui-name-sub{color:white!important}.photo-cover #ui-subtitle{color:#fff!important}.waves{position:absolute;width:110%;height:100%;left:-5%;top:0;z-index:-1;stroke:var(--wave,var(--accent));stroke-width:.7;opacity:.27;fill:none}
.header-controls{gap:9px;margin:0 0 4px}
.header-controls button,#public-theme-toggle-btn{color:white;border:0;display:grid;place-items:center}
#public-theme-toggle-btn,#share-card,.language-switch{background:#ffffff0e;border:1px solid #ffffff29;border-radius:28px}
#public-theme-toggle-btn,#share-card{width:44px;height:44px}
#share-card{margin-right:auto}
.language-switch{padding:3px}
.language-switch button{min-height:36px;min-width:46px;font-size:11px;letter-spacing:.04em}
.language-switch button[aria-pressed=true]{background:#fffdf6;color:var(--ink)}
.demo-tag{order:-1;font-size:10px;letter-spacing:.15em;color:var(--gold)}
.header-backdrop>.relative{margin-bottom:10px}
#ui-logo-img,#ui-logo-monogram{border-radius:50%;box-shadow:0 0 0 4px #ffffff13,0 5px 18px #0002;border:1px solid var(--wave)}
#ui-logo-monogram{font:normal 32px Georgia,serif;background:var(--ink)!important;color:var(--gold)}
#ui-name{font:500 clamp(25px,7vw,32px)/1.15 Georgia,serif;letter-spacing:.075em}
#ui-name-sub{color:var(--gold)!important;font-size:12px;letter-spacing:.24em;margin-top:4px}
#ui-subtitle{color:#ffffffd9!important;font-size:13px;font-weight:400}
.curved-sheet{background:none;margin-top:-26px;position:relative;padding-top:0;gap:12px}
.curved-sheet>.bento-card,.services button{border-radius:21px;box-shadow:0 5px 16px #0f302b07,0 1px 3px #0c251e06}
#ui-feedback-card{padding:17px 18px}
#rating-intro{display:grid;grid-template-columns:40px 1fr;column-gap:12px;align-items:center}
#rating-intro img{grid-row:1/3;width:40px;height:40px}
#ui-rate-title{font-size:16px;letter-spacing:-.02em}
#ui-rate-sub{font-size:13px;margin:0}
#ui-rating-card .rating-controls{margin:6px 0 0}
#star-group{margin:auto;grid-template-columns:repeat(5,1fr);max-width:332px}
#star-group button{min-height:50px}
#star-group svg{width:34px;height:34px}
#star-group button[class*="text-slate"] svg{color:var(--brand);fill:var(--accent-soft);stroke:currentColor;stroke-width:1.15;stroke-linejoin:round}
#rating-status{margin:0;text-align:center}
#ui-rating-card:not(:has([aria-pressed=true])) #rating-status{display:none}
#gis-direct-link:not(.hidden){background:var(--button);color:var(--on-button);min-height:48px;margin-top:7px;font-size:15px;border-radius:14px;gap:12px}
#gis-direct-link:after{content:"";width:8px;height:8px;border-right:2px solid;border-top:2px solid;transform:rotate(45deg)}
#ui-bonus-card{border:none;border-radius:14px;padding:12px}
#ui-bonus-text{font-size:13px}
.services,.socials{display:flex;gap:11px}
.services.bento-card{background:none;border:none;box-shadow:none;overflow:visible}
.services>button,.socials>a{flex:1;min-width:0;width:auto}
.services>button{padding:15px;background:var(--card-bg);border:1px solid var(--card-border);align-items:start}
.services>button>div{display:grid;gap:10px;width:100%}
.services .w-10{background:var(--accent-soft)!important;color:var(--brand);width:42px;height:42px;border-radius:14px}
.services .w-10 svg{width:24px;height:24px}
.services button>svg{position:absolute;top:27px;right:16px}
#offer-icon,#food-icon,.socials>a>:nth-child(2),#ui-ig-desc,#ui-wa-card-desc,.action-group>:before{display:none}
#ui-menu-title,#ui-wifi-title{font-size:16px;overflow-wrap:anywhere}
#ui-menu-desc,#ui-wifi-sub{margin-top:2px;font-size:12px;line-height:1.4;overflow-wrap:anywhere}
.socials{gap:0;padding:4px}.socials>a.hidden{display:none!important}.socials>a:not(.hidden){flex:1 1 0%;justify-content:center}
.socials>a{padding:10px 1px;justify-content:center}
.socials>a>div{flex-direction:column;gap:4px}
.socials .w-10{width:32px;height:32px;background:none!important}
.socials .service-icon{width:28px;height:28px}
.socials .text-sm{font-size:12px;font-weight:600}
#business-info p:not(.hidden){display:flex;gap:10px;align-items:start;font-size:14px}
#business-info p svg{color:var(--brand);width:18px}
#business-info p span+span{min-width:0}
.curved-sheet footer{padding:0;letter-spacing:.045em}
#security-lock-trigger{padding:12px}
#security-lock-trigger svg{width:15px;height:15px}
[data-close]{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--input-bg);flex-shrink:0}
#review-modal,#wifi-modal,#sample-menu-modal{background:#070a0eaa;backdrop-filter:none}
#review-modal-card,#wifi-modal>.bento-card{border-radius:24px}
#review-modal-card .accent-text,#modal-wifi-pwd{color:var(--brand)}
#review-modal-card .review-template{padding:9px 10px;border-radius:14px;line-height:1.45}
#review-modal-card .review-template button{background:var(--card-bg);border-radius:10px;padding:6px 9px}
#wifi-modal>.bento-card{max-height:92dvh;overflow:auto;overflow-wrap:anywhere}
#modal-wifi-pwd{min-width:0}
#wifi-modal [hidden]{display:none!important}
#wifi-modal .my-4{margin:12px 0 0}
#wifi-qr-box{width:min(52vw,184px);aspect-ratio:1;margin:0 auto}
#modal-wifi-qr{width:100%;height:auto;border-radius:13px;image-rendering:pixelated}
#modal-wifi-qr-hint,#wifi-open,#modal-wifi-ssid-label,#modal-wifi-pwd-label{font-size:13px;color:var(--modal-sub);line-height:1.45}
#wifi-open{margin-top:5px}
.wifi-row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:4px;margin:-6px 0 0}
#wifi-ssid-copy{font-size:13px;font-weight:650;min-height:38px;color:var(--brand);text-decoration:underline;text-underline-offset:3px}
@media(max-height:640px){#wifi-qr-box{width:142px}}
#copy-wifi-pwd-btn{background:var(--button);color:var(--on-button)}
#sample-menu-modal:not(.hidden){display:flex;align-items:end;justify-content:center}
.menu-sheet{width:min(100%,580px);background:var(--card-bg);border-radius:26px 26px 0 0;display:flex;flex-direction:column;max-height:94vh;max-height:94dvh;overflow:hidden;padding-bottom:env(safe-area-inset-bottom)}
.menu-heading{display:flex;align-items:center;gap:8px;padding:12px 14px 12px 20px;border-bottom:1px solid var(--card-border)}
#sample-menu-title{font-size:19px;font-weight:700;flex:1;letter-spacing:-.02em}
.menu-sheet button:not([hidden]){min-width:44px;min-height:44px;display:grid;place-items:center;border-radius:50%;background:var(--input-bg)}
#menu-tabs:not([hidden]){display:flex;gap:4px;padding:4px;background:var(--input-bg);margin:12px 16px 4px;border-radius:16px}
#menu-tabs button{flex:1;border-radius:13px;font-size:14px;font-weight:650}
#menu-tabs [aria-pressed=true],#menu-retry:not([hidden]){background:var(--button);color:var(--on-button)}
#menu-list{overflow:auto;overscroll-behavior:contain;padding:0 16px 20px}
#menu-catalog input{position:sticky;top:0;z-index:1;background:var(--input-bg);border:1px solid var(--modal-border);border-radius:14px;padding:12px 14px;margin:12px 0;width:100%;font-size:16px}
#menu-catalog details{border:0;border-bottom:1px solid var(--card-border);border-radius:0}
#menu-catalog summary{list-style:none;display:flex;align-items:center;justify-content:space-between;padding:15px 5px;font-size:17px}
#menu-catalog summary::-webkit-details-marker{display:none}
#menu-catalog summary:after{content:"+";font-size:20px;font-weight:400;color:var(--brand)}
#menu-catalog details[open] summary:after{content:"−"}
#menu-catalog ul{padding:0 5px 12px}
#menu-catalog li{padding:13px 0;font-size:15px}
#menu-catalog li[hidden]{display:none}
#menu-catalog li span:last-child{color:var(--brand)}
#menu-text:not(:empty),#menu-external-link:not([hidden]){display:block;margin-top:16px}
#menu-external-link{font-weight:bold;color:var(--brand)}
#menu-gallery:not([hidden]){display:flex;flex-direction:column;min-height:0;flex:1 1 auto}
#menu-image-viewport{position:relative;background:var(--shell-bg);overflow:hidden;touch-action:none;user-select:none;display:grid;place-content:center;justify-items:center;gap:12px;min-height:0;height:65vh;height:65dvh;flex:auto}
#menu-image{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;user-select:none;-webkit-touch-callout:none}
#menu-image-status{font-size:14px}
#menu-retry:not([hidden]){border-radius:14px;padding:8px 14px}
#menu-gallery-controls{display:flex;align-items:center;justify-content:center;gap:8px;padding:10px 8px}
#menu-gallery-controls :disabled{opacity:.35}
#menu-page{font-size:13px;font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap}
#menu-dots:not([hidden]){display:flex}
#menu-dots button{min-width:clamp(19px,6vw,28px);background:none}
#menu-dots button:before{content:"";width:7px;height:7px;background:var(--text-muted);opacity:.5;border-radius:8px}
#menu-dots button[aria-current=true]:before{width:16px;background:var(--brand);opacity:1}
#menu-zoom{margin-left:6px}
#sample-menu-modal.full .menu-sheet{width:100%;height:100%;max-height:none;border-radius:0}
#sample-menu-modal.full #menu-tabs{display:none}
button:focus-visible,a:focus-visible,summary:focus-visible{outline:2px solid var(--accent);outline-offset:-3px}
@media(min-width:640px){
 .app-shell{min-height:0;border-radius:28px;box-shadow:0 16px 70px #0b251c14}
 .header-backdrop{border-radius:28px 28px 0 0}
 #sample-menu-modal:not(.hidden){align-items:center}
 .menu-sheet{border-radius:26px}
}
@media(min-width:940px){
 body{align-items:center}
 .app-shell:has(.header-backdrop){max-width:924px;display:grid;grid-template-columns:42% minmax(0,1fr)}
 .header-backdrop{border-radius:28px 0 0 28px;display:flex;flex-direction:column;justify-content:center;padding:90px 26px}
 .header-controls{position:absolute;top:22px;left:22px;right:22px}
 .curved-sheet{margin:0;padding:24px 24px 8px;align-self:center}
 #cloud-status:not(.hidden){position:absolute;right:0;top:25%;width:58%}
}
@media(max-width:360px){.curved-sheet{padding-inline:10px}.services>button{padding:12px}.socials .text-sm{font-size:11px}#menu-gallery-controls{gap:4px}}
@media(hover:hover){.services button:hover,.socials a:hover,.menu-sheet button:enabled:hover,#gis-direct-link:hover{filter:brightness(.95)}}
.action-group.hidden,.menu-sheet [hidden]{display:none!important}
#sample-menu-modal .menu-sheet{min-width:0}
#menu-image-viewport{isolation:isolate}
#menu-image-status:empty{display:none}
#ui-feedback-card:has(#ui-rating-card.hidden){padding:0;background:none;box-shadow:none;border:0}
#ui-rating-card.hidden+#ui-bonus-card{margin:0}
#modal-wifi-qr-hint[hidden],#copy-wifi-pwd-btn[hidden]{display:none}
#ui-logo-img{background:#fff;object-fit:contain}
#review-modal-card .review-template p{overflow-wrap:anywhere}
@media(max-height:490px){.menu-heading{padding-block:3px}#menu-gallery-controls{padding-block:4px}}
#action-wa-btn img{filter:brightness(0) saturate(100%) invert(49%) sepia(72%) saturate(548%) hue-rotate(101deg) brightness(96%)}
@media(min-width:940px){body:has(.header-backdrop){align-items:center}}
</style>
<header class="header-backdrop pt-5 pb-6 px-6 text-center relative">
<div class="header-controls"><button id="share-card" type="button"></button>
<div class="language-switch" aria-label="Тіл / Язык">
<button type="button" id="lang-kk-btn">ҚАЗ</button>
<button type="button" id="lang-ru-btn">РУС</button>
</div>
<button type="button" id="public-theme-toggle-btn" title="Теманы ауыстыру"
aria-label="Теманы ауыстыру">☀️</button>
</div>


<div class="relative w-20 h-20 mx-auto mb-3.5">
<img id="ui-logo-img" alt="Логотип"
class="hidden w-20 h-20 rounded-2xl object-cover border"
style="border-color: var(--accent-border);">
<div id="ui-logo-monogram"
class="w-20 h-20 rounded-2xl border flex items-center justify-center font-display text-2xl font-extrabold accent-text"
style="background-color: var(--card-bg); border-color: var(--accent-border);">
QC</div>
</div>


<h1 id="ui-name"
class="font-display text-2xl sm:text-3xl font-extrabold tracking-wide uppercase leading-tight">
QAZAQ</h1>
<p id="ui-name-sub" class="font-display text-xs sm:text-sm font-bold tracking-[0.18em] uppercase mt-1.5"
style="color: var(--header-text);">COFFEE & KITCHEN</p>
<p id="ui-subtitle" class="text-xs mt-1.5 font-medium" style="color: var(--header-sub);">
Кофехана & Мейрамхана • Астана</p>
</header>


<div class="curved-sheet px-4 pb-6">

<section id="ui-feedback-card" class="bento-card rounded-2xl p-4">
<div id="ui-rating-card">
<div id="rating-intro" role="button" tabindex="0" aria-haspopup="dialog" aria-controls="review-modal">
<h2 id="ui-rate-title" class="font-display text-sm sm:text-base font-bold leading-snug">Қызмет көрсетуді
бағалаңыз:</h2>
<p id="ui-rate-sub" class="text-[11px] sm:text-xs mt-0.5" style="color: var(--text-secondary);">Сіздің
пікіріңіз бізге күн сайын
жақсаруға көмектеседі</p>

</div>
<div class="rating-controls mt-3">
<img class="gis-mark" src="data:image/webp;base64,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" width="48" height="48" alt="2GIS" decoding="async">
<div class="min-w-0 flex-1">
<div id="star-group" class="rating-stars" role="group" aria-label="Бағалау">
<button type="button" data-star="1" aria-label="1" aria-pressed="false" class="star-btn text-slate-400/50">
<svg class="w-7 h-7 fill-current" viewBox="0 0 24 24">
<path
d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
</svg>
</button>
<button type="button" data-star="2" aria-label="2" aria-pressed="false" class="star-btn text-slate-400/50">
<svg class="w-7 h-7 fill-current" viewBox="0 0 24 24">
<path
d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
</svg>
</button>
<button type="button" data-star="3" aria-label="3" aria-pressed="false" class="star-btn text-slate-400/50">
<svg class="w-7 h-7 fill-current" viewBox="0 0 24 24">
<path
d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
</svg>
</button>
<button type="button" data-star="4" aria-label="4" aria-pressed="false" class="star-btn text-slate-400/50">
<svg class="w-7 h-7 fill-current" viewBox="0 0 24 24">
<path
d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
</svg>
</button>
<button type="button" data-star="5" aria-label="5" aria-pressed="false" class="star-btn text-slate-400/50">
<svg class="w-7 h-7 fill-current" viewBox="0 0 24 24">
<path
d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
</svg>
</button>
</div>
<p aria-live="polite" id="rating-status" class="text-[11px] font-semibold mt-0.5"
style="color: var(--text-secondary);">
Жұлдызшаны таңдаңыз ↑</p>
</div>
</div>
<button type="button" id="gis-direct-link" class="gis-direct-link hidden w-full"
aria-haspopup="dialog" aria-controls="review-modal"></button>
</div>
<div id="ui-bonus-card" class="bonus-panel hidden">
<span aria-hidden="true">🎁</span>
<div>
<p id="ui-bonus-badge" class="font-bold text-xs">Арнайы ұсыныс</p>
<p id="ui-bonus-text" class="text-xs leading-relaxed mt-1"></p>
</div>
</div>
</section>


<section class="action-group bento-card services">
<button type="button" id="action-menu-btn"
class="bento-card-interactive w-full p-3.5 flex items-center justify-between text-left">
<div class="flex items-center gap-3 min-w-0">
<div class="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
style="background-color: #FEF3C7;"></div>
<div class="min-w-0">
<div id="ui-menu-title" class="text-sm font-bold">Онлайн-мәзір / Прайс</div>
<div id="ui-menu-desc" class="text-[11px]" style="color: var(--text-secondary);">
Толық тізім мен
бағаларды көру</div>
</div>
</div>
<svg class="w-4 h-4 shrink-0" style="color: var(--text-muted);" fill="none" stroke="currentColor"
viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
</svg>
</button>

<button type="button" id="action-wifi-btn"
class="bento-card-interactive w-full p-3.5 flex items-center justify-between text-left">
<div class="flex items-center gap-3 min-w-0">
<div class="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
style="background-color: #E0F2FE;"></div><div class="min-w-0"><div id="ui-wifi-title" class="text-sm font-bold truncate">Wi-Fi-ға қосылу</div>
<div id="ui-wifi-sub" class="text-[11px] truncate" style="color: var(--text-secondary);">
Тегін интернет
</div>
</div>
</div>
<svg class="w-4 h-4 shrink-0" style="color: var(--text-muted);" fill="none" stroke="currentColor"
viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
</svg>
</button>
</section>

<section class="action-group bento-card socials">
<a id="action-ig-btn" href="#" target="_blank" rel="noopener noreferrer"
class="bento-card-interactive w-full p-3.5 flex items-center justify-between">
<div class="flex items-center gap-3 min-w-0">
<div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
<img class="service-icon service-icon-local" src="data:image/webp;base64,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"
width="32" height="32" alt="" decoding="async">
</div>
<div class="min-w-0">
<div id="ui-ig-title" class="text-sm font-bold truncate">Instagram парақшамыз</div>
<div id="ui-ig-desc" class="text-[11px] truncate" style="color: var(--text-secondary);">
Жаңалықтар, акциялар және фотолар
</div>
</div>
</div>
<svg class="w-4 h-4 shrink-0" style="color: var(--text-muted);" fill="none" stroke="currentColor"
viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
</svg>
</a>

<a id="action-tiktok-btn" target="_blank" rel="noopener noreferrer"
class="hidden bento-card-interactive w-full p-3.5 flex items-center justify-between">
<div class="flex items-center gap-3 min-w-0">
<span class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
<img class="service-icon service-icon-local" src="data:image/webp;base64,UklGRnoEAABXRUJQVlA4IG4EAACQGQCdASpQAFAAPikQh0KhoQqVgtIMAUJaADUidF+Z6jl1X8lfwz5NrwBkjfO1+E/Lv/GdoDzAP1A/sXUA8wH7Afrd2APQA/UDrHfQW/Vr0vv25+Dz9if2b+Az+R/2XVnfAHTm6F3yN7GZPf77ku/BXY6/0vGBpO5mH/Z8t30d/z/8B8Bn8o/rv/C4DP9gD44NbzojWgWsymV9+hh08xxulNM3n9MZv+f4+fc1M3ETnRVtXhlGQi3DxqpHWSmUs90SLS2VbUnmp/uttDsz10GKt063rCAA/v9gGountl8Qimv/ooJ/vG/tH5Pp8Kd3lR3RUK/2tv5atSuxJrxDR638y+cwfDt29OWx3PEivwwofEfrH8MPO3Bg8ZS9Upzh9pUcSpw/nHUyhNGB94CCJKV6g2yfkTic6F7bmMfkTfAGU/onTbPmPDTPmvMLh7OIiHmF635ySlI+4fED+YnTRWGeUbn4v1G4HrFudas0O8W/8Cll+vXPlAzdwg5PH4I0ucXBpvXnhlMqgQR+jl1tO+daAXt2PG060h/IrhjNX6dPY0EnvD66WAXlRJtLWXjq8aTKibkNxIr6QLyihun72J5hpTA0FjricMEPzkm3RuI1W0qrVy1PDl34+taVuivBvSSR9/bqa1yD5V+RW2ydNd7z3uC/vQgAb9bj7T8NoIjQ3X1RwjMv1vvR5VeiOCuu7GIyeB5jIwbWIfKPcAstLCjL/P9SQb4n/7vbNeLLgVw0re50RXFjOa5a9XhnTWIDRn90n/OSHIJlxSRPTCp/9T80o/zFtgj9ph3blfTSki/bBvduM3FbfX/y5F/s1vOnFNw5n427xJ8jluINMo+HEz/Qv9f1MNPQl9/v89tA0PbkFmKn4ZgKitUpJ/af92SRED/9ss01qmVcLNKa7wtk76M2TRgSl8t4ru5uSGq2vwof7u1L1IqBCeK98a2eTy+VpltfqapeOaNrFLKeoe4DSeeoyM/coF4IwVSvz0LUQ4qnMLhyoDqPT2fvOEjcfllbwZGLh09IMg5Z/+QyAkIy/qzYmjc/WfnNqN/+mWs754CxqLz/kfCgsCvcqFhtjmXvtwmAyQ4nH54J8CMj3Xlw4leTUbyzl7T958TmYgNWSJv31Jx0qC6BxQioMHZEtGzyy06UtqZQTc/3IeOqHxRu5R4mBMS9b0HfdOrV8wsMPlaLLLKOU/ZfbUvvV7Sqkz0sW8TOZ1HgFbZr3f7MCScmObYQvDZ8v/8v8/hunlU0Q7lHQ9AT46rA9Ug7z+K0i6Xzinj54h/vvqcny81pCGQwCaMzpJz51r/9sjp8Xyco/yaxb/JNtJP5PmOgt1YkJiP2/Yg93ji3pMUeGjhLJOYhwbzozx+mreinllJuoPIPRqSfMpBqUCuI1hfDxOKKonOYSDdINaNKEj68FvKZJ81j74hD4HhpT1aG8Lc950zF1tfSPQB0vpwH96ctmMFGFlZBpTFx/KaMy3gxvfTzgHnMJRCVk0OgcogkQVGqKm0AAAA="
width="32" height="32" alt="" decoding="async">
</span>
<div id="ui-tiktok-title" class="text-sm font-bold">TikTok парақшамыз</div>
</div>
<span aria-hidden="true">›</span>
</a>

<a id="action-wa-btn" rel="noreferrer"
class="bento-card-interactive w-full p-3.5 flex items-center justify-between text-left">
<div class="flex items-center gap-3 min-w-0">
<div class="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
style="background-color: #DCFCE7; color: #16A34A;"><img class="service-icon" src="data:image/svg+xml;base64,PHN2ZyByb2xlPSJpbWciIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU+V2hhdHNBcHA8L3RpdGxlPjxwYXRoIGQ9Ik0xNy40NzIgMTQuMzgyYy0uMjk3LS4xNDktMS43NTgtLjg2Ny0yLjAzLS45NjctLjI3My0uMDk5LS40NzEtLjE0OC0uNjcuMTUtLjE5Ny4yOTctLjc2Ny45NjYtLjk0IDEuMTY0LS4xNzMuMTk5LS4zNDcuMjIzLS42NDQuMDc1LS4yOTctLjE1LTEuMjU1LS40NjMtMi4zOS0xLjQ3NS0uODgzLS43ODgtMS40OC0xLjc2MS0xLjY1My0yLjA1OS0uMTczLS4yOTctLjAxOC0uNDU4LjEzLS42MDYuMTM0LS4xMzMuMjk4LS4zNDcuNDQ2LS41Mi4xNDktLjE3NC4xOTgtLjI5OC4yOTgtLjQ5Ny4wOTktLjE5OC4wNS0uMzcxLS4wMjUtLjUyLS4wNzUtLjE0OS0uNjY5LTEuNjEyLS45MTYtMi4yMDctLjI0Mi0uNTc5LS40ODctLjUtLjY2OS0uNTEtLjE3My0uMDA4LS4zNzEtLjAxLS41Ny0uMDEtLjE5OCAwLS41Mi4wNzQtLjc5Mi4zNzItLjI3Mi4yOTctMS4wNCAxLjAxNi0xLjA0IDIuNDc5IDAgMS40NjIgMS4wNjUgMi44NzUgMS4yMTMgMy4wNzQuMTQ5LjE5OCAyLjA5NiAzLjIgNS4wNzcgNC40ODcuNzA5LjMwNiAxLjI2Mi40ODkgMS42OTQuNjI1LjcxMi4yMjcgMS4zNi4xOTUgMS44NzEuMTE4LjU3MS0uMDg1IDEuNzU4LS43MTkgMi4wMDYtMS40MTMuMjQ4LS42OTQuMjQ4LTEuMjg5LjE3My0xLjQxMy0uMDc0LS4xMjQtLjI3Mi0uMTk4LS41Ny0uMzQ3bS01LjQyMSA3LjQwM2gtLjAwNGE5Ljg3IDkuODcgMCAwMS01LjAzMS0xLjM3OGwtLjM2MS0uMjE0LTMuNzQxLjk4Mi45OTgtMy42NDgtLjIzNS0uMzc0YTkuODYgOS44NiAwIDAxLTEuNTEtNS4yNmMuMDAxLTUuNDUgNC40MzYtOS44ODQgOS44ODgtOS44ODQgMi42NCAwIDUuMTIyIDEuMDMgNi45ODggMi44OThhOS44MjUgOS44MjUgMCAwMTIuODkzIDYuOTk0Yy0uMDAzIDUuNDUtNC40MzcgOS44ODQtOS44ODUgOS44ODRtOC40MTMtMTguMjk3QTExLjgxNSAxMS44MTUgMCAwMDEyLjA1IDBDNS40OTUgMCAuMTYgNS4zMzUuMTU3IDExLjg5MmMwIDIuMDk2LjU0NyA0LjE0MiAxLjU4OCA1Ljk0NUwuMDU3IDI0bDYuMzA1LTEuNjU0YTExLjg4MiAxMS44ODIgMCAwMDUuNjgzIDEuNDQ4aC4wMDVjNi41NTQgMCAxMS44OS01LjMzNSAxMS44OTMtMTEuODkzYTExLjgyMSAxMS44MjEgMCAwMC0zLjQ4LTguNDEzWiIvPjwvc3ZnPg==" alt=""></div>
<div class="min-w-0">
<div id="ui-wa-card-title" class="text-sm font-bold truncate">Кері байланыс / WhatsApp</div>
<div id="ui-wa-card-desc" class="text-[11px] truncate"
style="color: var(--text-secondary);">Сапа менеджеріне хабарласу
</div>
</div>
</div>
<svg class="w-4 h-4 shrink-0" style="color: var(--text-muted);" fill="none" stroke="currentColor"
viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
</svg>
</a>
</section>

<section id="business-info" aria-label="Мекеме туралы" class="hidden bento-card rounded-2xl p-4 space-y-2 text-sm break-words">
<p id="business-info-address" class="hidden"><span aria-hidden="true">📍</span> <span></span></p>
<p id="business-info-hours" class="hidden"><span aria-hidden="true">🕒</span> <span></span></p>
<p id="business-info-note" class="hidden whitespace-pre-wrap"></p>
</section>


<footer class="pt-3 pb-1 text-center select-none">
<div class="inline-flex items-center justify-center gap-1.5 text-[11px]"
style="color: var(--text-muted);">
<span>Smart NFC · Astana</span>
<button id="security-lock-trigger" type="button" aria-label="Жеке кабинет" title="Кабинетті ашу үшін 5 рет басыңыз"
class="hidden p-1 rounded-lg opacity-60 hover:opacity-100 transition"></button>
</div>
</footer>
</div>


<div id="review-modal" role="dialog" aria-labelledby="modal-review-title"
class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
<div id="review-modal-card"
class="bento-card w-full max-w-[420px] rounded-3xl p-5 sm:p-6 max-h-[90vh] flex flex-col shadow-2xl fade-in">
<div class="review-modal-header flex items-center justify-between pb-3 border-b shrink-0"
style="border-color: var(--modal-border);">
<div>
<h3 id="modal-review-title" class="font-display text-base sm:text-lg font-bold">Қызметті бағалау
</h3>
<p id="modal-review-sub" class="text-[11px]" style="color: var(--modal-sub);">Пікіріңіз біз үшін
өте маңызды</p>
</div>
<button type="button" data-close="review-modal" aria-label="Жабу"
class="w-9 h-9 rounded-full bg-slate-500/15 hover:bg-slate-500/25 active:scale-90 flex items-center justify-center text-base font-bold transition shrink-0">✕</button>
</div>

<div class="review-modal-content overflow-y-auto pt-4 space-y-4">
<div class="text-center">
<div id="modal-star-group" class="flex justify-center items-center gap-2 my-1"
role="radiogroup">
<button type="button" data-star="1"
class="star-btn p-1 text-slate-400/50 focus:outline-none">
<svg class="w-11 h-11 fill-current" viewBox="0 0 24 24">
<path
d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
</svg>
</button>
<button type="button" data-star="2"
class="star-btn p-1 text-slate-400/50 focus:outline-none">
<svg class="w-11 h-11 fill-current" viewBox="0 0 24 24">
<path
d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
</svg>
</button>
<button type="button" data-star="3"
class="star-btn p-1 text-slate-400/50 focus:outline-none">
<svg class="w-11 h-11 fill-current" viewBox="0 0 24 24">
<path
d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
</svg>
</button>
<button type="button" data-star="4"
class="star-btn p-1 text-slate-400/50 focus:outline-none">
<svg class="w-11 h-11 fill-current" viewBox="0 0 24 24">
<path
d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
</svg>
</button>
<button type="button" data-star="5"
class="star-btn p-1 text-slate-400/50 focus:outline-none">
<svg class="w-11 h-11 fill-current" viewBox="0 0 24 24">
<path
d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
</svg>
</button>
</div>
<p id="modal-rating-status" class="text-xs sm:text-sm font-bold accent-text mt-1"></p>
</div>


<div id="private-feedback-panel" class="hidden pt-3 border-t fade-in"
style="border-color: var(--modal-border);">
<div class="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-3.5 mb-3">
<p id="ui-low-title" class="text-xs sm:text-sm font-bold text-amber-500">Қызметімізді
жақсартуға көмектесіңіз</p>
<p id="ui-low-sub" class="text-[11px] sm:text-xs mt-0.5" style="color: var(--modal-sub);">
Хабарламаңыз
тікелей Сапа менеджері WhatsApp-ына жіберіледі:</p>
</div>
<div id="quick-tags-container" class="flex flex-wrap gap-1.5 mb-3"></div>
<textarea id="private-message-input" rows="3"
placeholder="Ұсынысыңызды немесе ескертуіңізді осында жазыңыз..."
class="themed-input w-full rounded-2xl p-3.5 text-sm"></textarea>
<button type="button" id="send-wa-feedback-btn"
class="mt-3.5 w-full py-3.5 px-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] active:scale-[0.99] transition text-black font-bold text-sm flex items-center justify-center gap-2 shadow-lg">
<span id="ui-wa-btn-text">WhatsApp арқылы Сапа менеджеріне жіберу</span>
</button>
</div>


<div id="public-feedback-panel" class="hidden pt-3 border-t fade-in"
style="border-color: var(--modal-border);">
<p id="ui-high-sub" role="alert"></p>
<div id="templates-container"></div>
</div>
</div>
<div id="review-public-actions">
<a id="ui-gis-btn"
class="w-full py-3.5 px-4 rounded-2xl bg-[#26B34B] hover:bg-[#209e41] active:scale-[0.99] transition text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#26B34B]/25">
<span id="ui-gis-btn-text">2GIS-те пікір қалдыру</span>
</a>
<a id="ui-gis-web-btn" target="_blank" rel="noopener noreferrer"
class="hidden block text-center text-xs underline">Браузерде ашу</a>
</div>
</div>
</div>


<div id="sample-menu-modal" role="dialog" aria-modal="true" aria-labelledby="sample-menu-title" class="hidden fixed inset-0 z-50">
  <div class="menu-sheet fade-in">
    <div class="menu-heading">
      <h3 id="sample-menu-title"></h3>
      <button id="menu-expand" type="button" class="hidden"></button>
      <button type="button" data-close="sample-menu-modal"></button>
    </div>
    <div id="menu-tabs" hidden>
      <button id="menu-list-tab" type="button"></button>
      <button id="menu-photo-tab" type="button"></button>
    </div>
    <div id="menu-list">
      <div id="menu-catalog"></div>
      <div id="menu-text" class="whitespace-pre-wrap break-words text-sm"></div>
      <a id="menu-external-link" target="_blank" rel="noopener noreferrer"></a>
    </div>
    <div id="menu-gallery" hidden>
      <div id="menu-image-viewport">
        <img id="menu-image" alt="" draggable="false">
        <p id="menu-image-status" role="status"></p>
        <button id="menu-retry" type="button" hidden></button>
      </div>
      <div id="menu-gallery-controls">
        <button id="menu-prev" type="button"></button>
        <div id="menu-dots"></div>
        <span id="menu-page" aria-live="polite"></span>
        <button id="menu-next" type="button"></button>
        <button id="menu-zoom" type="button"></button>
      </div>
    </div>
  </div>
</div>
<div id="wifi-modal"
class="hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
<div class="bento-card w-full max-w-sm rounded-3xl p-5 shadow-2xl fade-in">
<div class="flex items-center justify-between pb-3 border-b" style="border-color: var(--modal-border);">
<h3 id="modal-wifi-title" class="font-display text-base font-bold flex items-center gap-2">
<span>📶</span> Wi-Fi-ға қосылу
</h3>
<button type="button" data-close="wifi-modal"
class="w-8 h-8 rounded-full bg-slate-500/15 hover:bg-slate-500/25 flex items-center justify-center text-sm">✕</button>
</div>
<div class="my-4 space-y-3 text-center">
<div id="wifi-qr-box"><img id="modal-wifi-qr" alt="Wi-Fi QR" width="184" height="184"></div>
<p id="modal-wifi-qr-hint" aria-live="polite"></p>
<div class="p-3 rounded-2xl themed-input text-left">
<div class="wifi-row"><div id="modal-wifi-ssid-label"></div><button type="button" id="wifi-ssid-copy"></button></div>
<div id="modal-wifi-ssid" dir="auto" class="font-bold"></div>
<p id="wifi-open" hidden></p>
</div>
<div id="wifi-secret" class="p-3 rounded-2xl themed-input flex text-left">
<div>
<div id="modal-wifi-pwd-label" class="text-[11px]" style="color: var(--modal-sub);">
Құпиясөз:</div>
<div id="modal-wifi-pwd" dir="auto" class="text-base font-mono font-bold accent-text mt-0.5"></div>
</div>
<button type="button" id="copy-wifi-pwd-btn"
class="py-2.5 px-3.5 rounded-xl accent-bg active:scale-95 font-bold text-xs transition">Құпиясөзді
көшіру</button>
</div>
</div>
</div>
</div>
`,
  gt = `https://firestore.googleapis.com/v1/projects/${Ge}/databases/(default)/documents/businesses`;
async function pt(e, n, t) {
  if (!/^[a-z0-9_-]+$/.test(e) || !ie(n)) throw new Error("invalid-menu-page");
  let i = await fetch(gt + "/" + e + "/menuPages/" + n, {
    cache: "no-store",
    credentials: "omit",
    signal: t,
  });
  if (!i.ok) throw new Error("menu-page-unavailable");
  let { fields: a } = await i.json(),
    o = a?.image?.stringValue;
  if (!ve(o)) throw new Error("invalid-menu-image");
  return o;
}
function be(e, n) {
  document.querySelectorAll(`${e} .star-btn`).forEach((t) => {
    let i = parseInt(t.dataset.star, 10),
      a = i <= n;
    (t.setAttribute("aria-pressed", String(i === n)),
      (t.style.color = a ? "var(--accent)" : ""),
      t.classList.toggle("text-slate-400/50", !a),
      (t.style.transform = i === n ? "scale(1.12)" : "scale(1)"));
  });
}
function bt() {
  let e = document.getElementById("review-modal"),
    n = document.getElementById("private-feedback-panel"),
    t = document.getElementById("public-feedback-panel"),
    i = document.getElementById("rating-status"),
    a = document.getElementById("modal-rating-status");
  function o(s) {
    ((s = s && !!ne(l.config.whatsapp)),
      t.classList.toggle("hidden", s),
      n.classList.toggle("hidden", !s),
      e.classList.remove("hidden"),
      (document.body.style.overflow = "hidden"));
  }
  document.getElementById("gis-direct-link").addEventListener("click", () => {
    (be("#modal-star-group", l.selectedRating),
      l.selectedRating || (a.textContent = j().pickStar),
      o(!1),
      e
        .querySelector('[data-close="review-modal"]')
        .focus({ preventScroll: !0 }));
  });
  let m = document.getElementById("rating-intro");
  ((m.onclick = () => document.getElementById("gis-direct-link").click()),
    (m.onkeydown = (s) => {
      (s.key === "Enter" || s.key === " ") && (s.preventDefault(), m.click());
    }));
  for (let s of ["kk", "ru"])
    document.getElementById(`lang-${s}-btn`).addEventListener("click", () => {
      l.lang !== s && (l.selectedFeedbackTags.clear(), Ye(s), le());
    });
  (document
    .getElementById("public-theme-toggle-btn")
    ?.addEventListener("click", () => {
      let s = l.userTheme === "light" ? "dark" : "light";
      (We(s), le());
    }),
    window.matchMedia &&
      window
        .matchMedia("(prefers-color-scheme: light)")
        .addEventListener("change", () => {
          try {
            localStorage.getItem(K.THEME) || ((l.userTheme = ye()), le());
          } catch {}
        }));
  function g(s) {
    l.selectedRating = s;
    let h = j();
    (be("#star-group", s), be("#modal-star-group", s));
    let w = s <= 3;
    ((i.textContent = w ? h.yourRatingLow(s) : h.yourRatingHigh(s)),
      (a.textContent = w ? h.modalRatingLow(s) : h.modalRatingHigh(s)),
      o(w));
  }
  function b(s) {
    if (s.classList.contains("closing")) return;
    function h() {
      (s.classList.add("hidden"),
        s.classList.remove("closing"),
        (document.body.style.overflow = ""),
        dt(s));
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return h();
    (s.classList.add("closing"), setTimeout(h, 105));
  }
  function f() {
    b(e);
  }
  (document
    .querySelectorAll("#star-group .star-btn, #modal-star-group .star-btn")
    .forEach((s) => {
      s.addEventListener("click", () => {
        g(parseInt(s.dataset.star, 10));
      });
    }),
    e.addEventListener("click", (s) => {
      s.target === e && f();
    }),
    document.addEventListener("keydown", (s) => {
      s.key === "Escape" && !e.classList.contains("hidden") && f();
    }),
    document
      .getElementById("send-wa-feedback-btn")
      .addEventListener("click", () => {
        let s = j(),
          h = document.getElementById("private-message-input").value.trim(),
          w = ne(l.config.whatsapp);
        if (!w) return;
        let E =
            l.selectedFeedbackTags.size > 0
              ? `${s.waCategory}: ${Array.from(l.selectedFeedbackTags).join(", ")}
`
              : "",
          R =
            l.selectedRating > 0
              ? s.waGreeting(l.config.name, l.selectedRating)
              : l.config.name,
          T = encodeURIComponent(`${R}
${E}${h || s.waDefaultMsg}`);
        window.open(
          `https://wa.me/${w}?text=${T}`,
          "_blank",
          "noopener,noreferrer",
        );
      }),
    ut(),
    ft());
  for (let s of ["sample-menu-modal", "wifi-modal"]) {
    let h = document.getElementById(s);
    h.addEventListener("click", (w) => {
      w.target === h && b(h);
    });
  }
  document.querySelectorAll("[data-close]").forEach((s) => {
    s.addEventListener("click", () => {
      b(document.getElementById(s.dataset.close));
    });
  });
}
function ht({ status: e, data: n }) {
  let t = document.getElementById("cloud-status");
  if (
    (t.insertAdjacentHTML("afterend", mt),
    document.querySelector(".header-backdrop").after(t),
    e === "ready")
  ) {
    l.config = oe(n);
    let i = pe();
    if (!window.frameElement?.draft) $e(i, l.config);
    let a = document.getElementById("security-lock-trigger");
    if (!window.frameElement?.draft) a.classList.remove("hidden");
    let o = 0;
    a.addEventListener("click", () => {
      ++o === 5 && location.assign(Xe(i, !0));
    });
  } else e === "demo" ? (l.config = oe(n)) : e === "legacy" && _e();
  (lt(e),
    bt(),
    !window.frameElement?.draft &&
      ze(() => {
        let i = document.querySelector(
          "#review-modal:not(.hidden) [data-close], #wifi-modal:not(.hidden) [data-close], #sample-menu-modal:not(.hidden) [data-close]",
        );
        return i
          ? (i.click(), !1)
          : (re(
              l.lang === "ru"
                ? "Ещё раз для выхода"
                : "Шығу үшін қайта басыңыз",
            ),
            !1);
      }),
    e === "ready" || e === "legacy" || e === "demo"
      ? le()
      : Ce(l.userTheme, l.config.accent));
}
function ft() {
  const e = d("modal-wifi-qr"),
    n = d("modal-wifi-qr-hint"),
    t = d("copy-wifi-pwd-btn");
  let i = 0,
    a;
  const o = () =>
    re(
      p(
        "Көшіру мүмкін болмады. Мәтінді басып тұрып көшіріңіз.",
        "Не удалось скопировать. Нажмите и удерживайте текст.",
      ),
    );
  (d("action-wifi-btn").addEventListener("click", async () => {
    const { wifiName: m, wifiPass: g } = l.config,
      b = ++i;
    (d("wifi-modal").classList.remove("hidden"),
      (d("wifi-ssid-copy").textContent = p("Атауын көшіру", "Копировать имя")),
      (d("wifi-open").hidden = !!g),
      (d("wifi-open").textContent = p(
        "Ашық желі · Құпиясөз қажет емес",
        "Открытая сеть · Пароль не нужен",
      )),
      (d("wifi-secret").hidden = !g),
      clearTimeout(a),
      (t.textContent = j().wifiCopyBtn),
      (n.textContent = p("QR-код дайындалуда…", "Создаём QR-код…")),
      (e.parentElement.hidden = !1),
      (e.style.visibility = "hidden"),
      e.removeAttribute("src"),
      (e.alt = p("Wi-Fi желісіне қосылу коды", "Код подключения к Wi-Fi")));
    try {
      const { renderWifi: f } = await import("./wifi-qr.js?v=5a0579f36bd8");
      if (b !== i) return;
      ((e.src = f(m, g || "")),
        (e.style.visibility = "visible"),
        (n.textContent = J
          ? p("Демо · Бұл сынақ желісі", "Демо · Это тестовая сеть")
          : g
            ? p(
                "Басқа телефонмен сканерлеңіз немесе төмендегі құпиясөзді көшіріңіз.",
                "Сканируйте другим телефоном или скопируйте пароль ниже.",
              )
            : p(
                "QR-кодты сканерлеңіз немесе Wi-Fi баптауларынан желіні таңдаңыз.",
                "Сканируйте код или выберите сеть в настройках Wi-Fi.",
              )));
    } catch {
      if (b !== i) return;
      ((e.parentElement.hidden = !0),
        (n.textContent = p(
          "QR-код ашылмады. Wi-Fi баптауларынан желіні таңдаңыз.",
          "QR-код недоступен. Выберите сеть в настройках Wi-Fi.",
        )));
    }
  }),
    (d("wifi-ssid-copy").onclick = () => se(l.config.wifiName, null, o)),
    (t.onclick = () => {
      l.config.wifiPass &&
        se(
          l.config.wifiPass,
          () => {
            (clearTimeout(a),
              (t.textContent = j().copiedBtn),
              (a = setTimeout(() => (t.textContent = j().wifiCopyBtn), 1700)));
          },
          o,
        );
    }));
}
export { ht as mount };
