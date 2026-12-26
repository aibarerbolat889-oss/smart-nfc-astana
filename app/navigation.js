// A single extra history entry for the public card, never for cabinet or preview.
export function guestNavigation() {
  if (window !== window.top || document.querySelector(".nfc-back-hint")) return;
  const hint = document.createElement("div");
  hint.className = "nfc-back-hint";
  hint.setAttribute("role", "status");
  document.body.append(hint);
  let timer;
  function clear() {
    clearTimeout(timer);
    hint.textContent = "";
  }
  function arm() {
    clear();
    if (history.state?.nfcGuard) return;
    const state = { ...history.state, nfcCard: true };
    history.replaceState(state, "");
    history.scrollRestoration = "manual";
    history.pushState({ ...state, nfcGuard: true }, "");
    history.scrollRestoration = "auto";
  }
  function closeOverlay() {
    const dialog = [...document.querySelectorAll("dialog[open]")].at(-1);
    if (dialog) {
      dialog.close();
      return true;
    }
    const close = document.querySelector(
      "#review-modal:not(.hidden) [data-close], #wifi-modal:not(.hidden) [data-close], #sample-menu-modal:not(.hidden) [data-close]",
    );
    if (close) {
      close.click();
      return true;
    }
    return false;
  }
  window.addEventListener("popstate", (event) => {
    if (event.state?.nfcGuard) {
      clear();
      return;
    }
    if (!event.state?.nfcCard) return;
    if (closeOverlay()) {
      arm();
      return;
    }
    // On the base entry a second Back follows the browser's normal history.
    hint.textContent =
      {
        ru: "Нажмите «Назад» ещё раз для выхода",
        en: "Press Back again to exit",
      }[document.documentElement.lang] ||
      "Шығу үшін «Артқа» батырмасын тағы бір рет басыңыз";
    clearTimeout(timer);
    timer = setTimeout(arm, 2500);
  });
  // A new action cancels the exit prompt, including launching the native 2GIS app.
  document.addEventListener(
    "click",
    () => {
      if (hint.textContent) arm();
    },
    true,
  );
  window.addEventListener("pagehide", clear);
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) arm();
  });
  arm();
}
// Close the review sheet synchronously before handing off to a website or app.
// This also leaves the right screen behind when an Android intent doesn't navigate.
export function leaveReview() {
  const panel = document.getElementById("review-modal");
  if (panel) {
    panel.classList.add("hidden");
    panel.classList.remove("closing");
    document.body.style.overflow = "";
  }
}
