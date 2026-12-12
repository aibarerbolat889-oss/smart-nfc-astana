import { initFirebase, loadInitialConfig, subscribeToCloudConfig, getCabinetRoute, getCompanyId, buildShareableUrl, state } from './state.js';
import { applyDesignTokens, renderPage } from './ui.js';
import { initCustomerInteractions } from './customer.js';

document.addEventListener("DOMContentLoaded", async () => {
    const params = new URLSearchParams(window.location.search);
    const hasBusiness = params.has("id");
    const legacyLink = params.has("cfg") && !hasBusiness;
    const notice = document.getElementById("cloud-status");
    const root = document.documentElement;
    const lock = document.getElementById("security-lock-trigger");
    let lockTaps = 0;

    lock.addEventListener("click", () => {
        const id = getCompanyId();
        if (!id || !hasBusiness || state.cloudStatus !== "ready") return;
        if (++lockTaps === 5) window.location.assign(buildShareableUrl(id, true));
    });

    function showStatus(status) {
        state.cloudStatus = status;
        lock.classList.toggle("hidden", !hasBusiness || status !== "ready");
        if (status !== "ready") lockTaps = 0;
        const messages = {
            paused: state.lang === "ru" ? "Страница заведения временно недоступна." : "Мекеме беті уақытша қолжетімсіз.",
            missing: "Бұл NFC сілтемесіне тиесілі мекеме табылмады.",
            error: "Мекеме деректерін жүктеу мүмкін болмады. Бетті қайта ашып көріңіз."
        };
        notice.textContent = messages[status] || "";
        notice.classList.toggle("hidden", !notice.textContent);
        root.classList.toggle("profile-unavailable", Boolean(notice.textContent));
        root.classList.remove("profile-loading");
    }

    loadInitialConfig();
    initCustomerInteractions();
    initFirebase();

    if (getCabinetRoute()) {
        const { initAdminSystem } = await import("./admin.js");
        initAdminSystem();
        root.classList.add("cabinet-route");
        applyDesignTokens(state.userTheme, state.config.accent);
        root.classList.remove("profile-loading");
        return;
    }

    if (legacyLink) {
        renderPage();
        showStatus("legacy");
        return;
    }

    const timeout = setTimeout(() => {
        applyDesignTokens(state.userTheme, state.config.accent);
        showStatus("error");
    }, 12000);
    subscribeToCloudConfig((status) => {
        clearTimeout(timeout);
        if (status === "ready" || (status === "missing" && !hasBusiness)) {
            renderPage();
            showStatus(status === "ready" ? "ready" : "empty");
        } else {
            applyDesignTokens(state.userTheme, state.config.accent);
            showStatus(status);
        }
    });
});
