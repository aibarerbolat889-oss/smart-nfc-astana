import { initFirebase, loadInitialConfig, subscribeToCloudConfig, state } from './state.js';
import { renderPage } from './ui.js';
import { initCustomerInteractions } from './customer.js';
import { initAdminSystem } from './admin.js';

document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const hasBusiness = params.has("id");
    const legacyLink = params.has("cfg") && !hasBusiness;
    const notice = document.getElementById("cloud-status");
    const sections = document.querySelectorAll(".curved-sheet > section, #ui-name, #ui-name-sub, #ui-subtitle");
    let cloudStatus = hasBusiness ? "loading" : "ready";

    function showCloudStatus(status) {
        cloudStatus = status;
        const messages = {
            loading: "Мекеме деректері жүктеліп жатыр…",
            missing: "Бұл NFC сілтемесіне тиесілі мекеме табылмады.",
            error: "Мекеме деректерін жүктеу мүмкін болмады. Бетті қайта ашып көріңіз."
        };
        notice.textContent = messages[status] || "";
        notice.classList.toggle("hidden", !notice.textContent);
        for (const section of sections) {
            section.style.display = hasBusiness && status !== "ready" ? "none" : "";
        }
    }

    loadInitialConfig();
    renderPage();
    showCloudStatus(cloudStatus);
    initCustomerInteractions();
    initAdminSystem();

    initFirebase();
    if (!legacyLink) {
        const timeout = hasBusiness ? setTimeout(() => {
            if (cloudStatus === "loading") showCloudStatus("error");
        }, 12000) : null;
        subscribeToCloudConfig((status) => {
            clearTimeout(timeout);
            state.cloudStatus = status;
            if (status === "ready") renderPage();
            if (hasBusiness) showCloudStatus(status);
        });
    }
});
