import { initFirebase, loadInitialConfig, subscribeToCloudConfig, getCabinetRoute, state } from './state.js';
import { applyDesignTokens, renderPage } from './ui.js';
import { initCustomerInteractions } from './customer.js';
import { initAdminSystem } from './admin.js';

document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const hasBusiness = params.has("id");
    const legacyLink = params.has("cfg") && !hasBusiness;
    const notice = document.getElementById("cloud-status");
    const root = document.documentElement;

    function showStatus(status) {
        state.cloudStatus = status;
        const messages = {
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
    initAdminSystem();
    initFirebase();

    if (getCabinetRoute()) {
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
