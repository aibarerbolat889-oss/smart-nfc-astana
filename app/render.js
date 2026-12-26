import { guestNavigation } from "./navigation.js";
import {
  app,
  $,
  all,
  lang,
  tr,
  setLanguage,
  track,
  themes,
  stack,
} from "./core.js";
import { collapse, classicHeader } from "./collapse.js";
export function css(name) {
  return new Promise((resolve, reject) => {
    const el = document.createElement("link");
    el.rel = "stylesheet";
    el.href = new URL(name + ".css", import.meta.url);
    el.onload = resolve;
    el.onerror = reject;
    document.head.append(el);
  });
}
export async function render(data, id, demo, preview = false) {
  const classic = !themes.some((t) => t[0] === data.design) && lang !== "en";
  if (!classic) {
    const [{ card }] = await Promise.all([import("./card.js"), css("style")]);
    card(app, data, { id, demo, preview });
    if (!preview) guestNavigation();
    let dispose;
    function bind() {
      dispose?.();
      dispose = collapse($(".hero"), $(".sheet"), {
        logo: $(".seal"),
        controls: $(".tools"),
        lines: all(".identity h1,.identity p"),
        overlap: 32,
        breakpoint: 959,
      });
    }
    bind();
    new MutationObserver(bind).observe(app, { childList: true });
    return;
  }
  const needsExtras =
    data.offer ||
    data.phone ||
    data.photos?.length ||
    data.order ||
    data.businessHours ||
    data.address ||
    data.blocks?.showInfo === false;
  const [{ mount }, , extra] = await Promise.all([
    import("../guest.js"),
    css("classic"),
    needsExtras ? import("./extras.js") : null,
  ]);
  document.body.className =
    "min-h-screen flex justify-center items-start sm:py-6 px-0 sm:px-4 font-sans antialiased";
  app.className =
    "app-shell w-full max-w-[440px] sm:rounded-[28px] sm:border relative";
  app.innerHTML =
    '<p id="cloud-status" class="hidden"></p><div id="toast-notification" role="status" class="hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 accent-bg font-bold text-xs py-2.5 px-4 rounded-full shadow-2xl"></div>';
  const profile = {
    logo: "",
    bonusText: "",
    instagramUrl: "",
    gisUrl: "",
    ...data,
    blocks: { ...data.blocks },
  };
  if (!demo && !profile.gisUrl) profile.blocks.showRating = false;
  mount({ status: demo ? "demo" : "ready", data: profile });
  if (!id) $("#security-lock-trigger").classList.add("hidden");
  classicHeader();
  if (!preview) {
    const en = document.createElement("button");
    en.textContent = "EN";
    en.style.cssText = "min-height:44px;min-width:44px;margin-left:6px";
    en.onclick = () => {
      setLanguage("en");
      location.reload();
    };
    $("footer").append(en);
  }
  const types = {
    "action-menu-btn": "menu",
    "action-wifi-btn": "wifi",
    "ui-gis-btn": "gis",
    "ui-gis-web-btn": "gis",
    "action-wa-btn": "wa",
    "action-call-btn": "call",
    "action-ig-btn": "ig",
    "action-tiktok-btn": "tt",
    "send-wa-feedback-btn": "wa",
  };
  document.addEventListener(
    "click",
    (e) => {
      const target = e.target.closest("a,button,.review-template");
      if (!target) return;
      if (
        preview &&
        (target.matches(
          "a,#send-wa-feedback-btn,#share-card,.review-template,#security-lock-trigger",
        ) ||
          target.closest("#templates-container") ||
          (target.id === "action-menu-btn" &&
            data.menuUrl &&
            !data.menuCatalog &&
            !data.menuImages?.length &&
            !data.menuText))
      ) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      if (!preview && !demo && data.statsEnabled === true && types[target.id])
        track(id, types[target.id]);
    },
    true,
  );
  extra?.extras(data, id, preview);
}
if (window.frameElement?.draft) {
  document.documentElement.lang = window.frameElement.locale || lang;
  const frame = window.frameElement;
  render(frame.draft, frame.businessId, false, true).catch(
    () =>
      (app.textContent = tr(
        "Қайталап көріңіз",
        "Повторите попытку",
        "Try again",
      )),
  );
}
