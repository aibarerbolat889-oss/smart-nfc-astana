import { menuImages, menuCatalog, renderMenuCatalog } from "./menu.js";
import { getCabinetRoute } from "./state.js";
import { webUrl, whatsappNumber } from "./links.js";
import { state, setUserLang, saveUserThemeOverride, getSystemTheme } from './state.js';
import { copyToClipboard, renderPage, t } from './ui.js';

function syncStarsVisual(containerSelector, rating) {
    document.querySelectorAll(`${containerSelector} .star-btn`).forEach((btn) => {
        const starVal = parseInt(btn.dataset.star, 10);
        const isSelected = starVal <= rating;
        btn.setAttribute("aria-pressed", String(starVal === rating));
        btn.style.color = isSelected ? "var(--accent)" : "";
        btn.classList.toggle("text-slate-400/50", !isSelected);
        btn.style.transform = starVal === rating ? "scale(1.12)" : "scale(1)";
    });
}

export function initCustomerInteractions() {
    const reviewModal = document.getElementById("review-modal");
    const privatePanel = document.getElementById("private-feedback-panel");
    const publicPanel = document.getElementById("public-feedback-panel");
    const statusText = document.getElementById("rating-status");
    const modalStatusText = document.getElementById("modal-rating-status");

    function openReviewModal(showPrivate) {
        publicPanel.classList.toggle("hidden", showPrivate);
        privatePanel.classList.toggle("hidden", !showPrivate);
        reviewModal.classList.remove("hidden");
        document.body.style.overflow = "hidden";
    }

    document.getElementById("gis-direct-link").addEventListener("click", () => {
        syncStarsVisual("#modal-star-group", state.selectedRating);
        if (!state.selectedRating) modalStatusText.textContent = t().pickStar;
        openReviewModal(false);
        reviewModal.querySelector('[data-close="review-modal"]').focus({ preventScroll: true });
    });

    document.getElementById("lang-kk-btn")?.addEventListener("click", () => {
        if (state.lang === "kk") return;
        state.selectedFeedbackTags.clear();
        setUserLang("kk");
        renderPage();
    });

    document.getElementById("lang-ru-btn")?.addEventListener("click", () => {
        if (state.lang === "ru") return;
        state.selectedFeedbackTags.clear();
        setUserLang("ru");
        renderPage();
    });

    document.getElementById("public-theme-toggle-btn")?.addEventListener("click", () => {
        const nextTheme = state.userTheme === "light" ? "dark" : "light";
        saveUserThemeOverride(nextTheme);
        renderPage();
    });

    if (window.matchMedia) {
        window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => {
            try {
                if (!localStorage.getItem("smart_nfc_user_theme_v1")) {
                    state.userTheme = getSystemTheme();
                    renderPage();
                }
            } catch { }
        });
    }

    function selectRatingAndOpenModal(rating) {
        state.selectedRating = rating;
        const dict = t();

        syncStarsVisual("#star-group", rating);
        syncStarsVisual("#modal-star-group", rating);

        const isLow = rating <= 3;
        statusText.textContent = isLow
            ? dict.yourRatingLow(rating)
            : dict.yourRatingHigh(rating);

        modalStatusText.textContent = isLow
            ? dict.modalRatingLow(rating)
            : dict.modalRatingHigh(rating);

        openReviewModal(isLow);
    }

    function closeReviewModal() {
        reviewModal.classList.add("hidden");
        document.body.style.overflow = "";
    }

    document.querySelectorAll("#star-group .star-btn, #modal-star-group .star-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            selectRatingAndOpenModal(parseInt(btn.dataset.star, 10));
        });
    });

    // «Кері байланыс / WhatsApp» батырмасы — тікелей кері байланыс панелін ашады
    document.getElementById("action-wa-btn")?.addEventListener("click", () => {
        state.selectedRating = 0;
        syncStarsVisual("#modal-star-group", state.selectedRating);
        modalStatusText.textContent = "";
        renderPage();
        openReviewModal(true);
    });

    reviewModal.addEventListener("click", (e) => {
        if (e.target === reviewModal) {
            closeReviewModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !reviewModal.classList.contains("hidden")) {
            closeReviewModal();
        }
    });

    document.getElementById("send-wa-feedback-btn").addEventListener("click", () => {
        const dict = t();
        const msg = document.getElementById("private-message-input").value.trim();
        const phone = whatsappNumber(state.config.whatsapp);
        if (!phone) return;
        const tags = state.selectedFeedbackTags.size > 0
            ? `${dict.waCategory}: ${Array.from(state.selectedFeedbackTags).join(", ")}\n`
            : "";
        const greeting = state.selectedRating > 0
            ? dict.waGreeting(state.config.name, state.selectedRating)
            : state.config.name;
        const text = encodeURIComponent(
            `${greeting}\n${tags}${msg || dict.waDefaultMsg}`
        );
        window.open(`https://wa.me/${phone}?text=${text}`, "_blank", "noopener,noreferrer");
    });

    const menuModal = document.getElementById("sample-menu-modal");
    const menuImage = document.getElementById("menu-image");
    const previous = document.getElementById("menu-prev");
    const next = document.getElementById("menu-next");
    let menuPages = [];
    let menuPage = 0;

    function showMenuPage(index) {
        if (index < 0 || index >= menuPages.length) return;
        menuPage = index;
        menuImage.src = menuPages[index];
        menuImage.alt = state.lang === "ru" ? `Страница меню ${index + 1}` : `Мәзірдің ${index + 1}-беті`;
        document.getElementById("menu-page").textContent = `${index + 1} / ${menuPages.length}`;
        previous.disabled = index === 0;
        next.disabled = index === menuPages.length - 1;
    }

    previous.addEventListener("click", () => showMenuPage(menuPage - 1));
    next.addEventListener("click", () => showMenuPage(menuPage + 1));
    document.getElementById("action-menu-btn").addEventListener("click", () => {
        const menuUrl = webUrl(state.config.menuUrl);
        const text = typeof state.config.menuText === "string" ? state.config.menuText.trim() : "";
        menuPages = menuImages(state.config.menuImages);
        const catalog = menuCatalog(state.config.menuCatalog);
        if (!text && !menuPages.length && !catalog.length) {
            if (menuUrl) window.open(menuUrl, "_blank", "noopener,noreferrer");
            return;
        }

        const dict = t();
        const russian = state.lang === "ru";
        document.getElementById("sample-menu-title").textContent = state.config.type === "restaurant"
            ? dict.menuTitleRestaurant : dict.menuTitleDetailing;
        renderMenuCatalog(document.getElementById("menu-catalog"), catalog);
        const body = document.getElementById("menu-text");
        body.textContent = text;
        body.classList.toggle("hidden", !text);
        const link = document.getElementById("menu-external-link");
        link.href = menuUrl || "#";
        link.textContent = russian ? "Открыть ссылку на меню" : "Мәзір сілтемесін ашу";
        link.classList.toggle("hidden", !menuUrl);
        document.getElementById("menu-gallery").classList.toggle("hidden", !menuPages.length);
        document.getElementById("menu-gallery-controls").classList.toggle("hidden", menuPages.length < 2);
        previous.textContent = russian ? "Назад" : "Алдыңғы";
        next.textContent = russian ? "Далее" : "Келесі";
        if (menuPages.length) showMenuPage(0);
        menuModal.classList.remove("hidden");
    });

    document.getElementById("action-wifi-btn").addEventListener("click", () => {
        const escapeWifi = (value) => (value || "").replace(/[\\;,:"]/g, "\\$&");
        const ssid = escapeWifi(state.config.wifiName);
        const password = escapeWifi(state.config.wifiPass);
        const payload = `WIFI:T:${password ? "WPA" : "nopass"};S:${ssid};P:${password};;`;
        const qrImg = document.getElementById("modal-wifi-qr");
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(payload)}`;
        document.getElementById("wifi-modal").classList.remove("hidden");
    });

    document.getElementById("copy-wifi-pwd-btn").addEventListener("click", function () {
        copyToClipboard(state.config.wifiPass || "", () => {
            this.textContent = t().copiedBtn;
            setTimeout(() => { this.textContent = t().wifiCopyBtn; }, 2000);
        });
    });

    for (const id of ["sample-menu-modal", "wifi-modal", "pin-security-modal", "generator-modal"]) {
        const modal = document.getElementById(id);
        modal.addEventListener("click", (event) => {
            const route = getCabinetRoute();
            if (event.target !== modal || (route && id === "pin-security-modal")
                || (route === "owner" && id === "generator-modal")) return;
            modal.classList.add("hidden");
        });
    }

    document.querySelectorAll("[data-close]").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.getElementById(btn.dataset.close).classList.add("hidden");
            document.body.style.overflow = "";
        });
    });
}
