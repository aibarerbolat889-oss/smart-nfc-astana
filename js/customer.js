import { state, setUserLang, saveUserThemeOverride, getSystemTheme } from './state.js';
import { copyToClipboard, renderPage, t } from './ui.js';

function syncStarsVisual(containerSelector, rating) {
    document.querySelectorAll(`${containerSelector} .star-btn`).forEach((btn) => {
        const starVal = parseInt(btn.dataset.star, 10);
        const isSelected = starVal <= rating;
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

        publicPanel.classList.toggle("hidden", isLow);
        privatePanel.classList.toggle("hidden", !isLow);

        reviewModal.classList.remove("hidden");
        document.body.style.overflow = "hidden";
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
        const dict = t();
        state.selectedRating = state.selectedRating || 2;
        syncStarsVisual("#modal-star-group", state.selectedRating);
        modalStatusText.textContent = dict.modalRatingLow(state.selectedRating);
        publicPanel.classList.add("hidden");
        privatePanel.classList.remove("hidden");
        reviewModal.classList.remove("hidden");
        document.body.style.overflow = "hidden";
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
        const phone = (state.config.whatsapp || "").replace(/\D/g, "");
        const tags = state.selectedFeedbackTags.size > 0
            ? `${dict.waCategory}: ${Array.from(state.selectedFeedbackTags).join(", ")}\n`
            : "";
        const text = encodeURIComponent(
            `${dict.waGreeting(state.config.name, state.selectedRating)}\n${tags}${msg || dict.waDefaultMsg}`
        );
        window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
    });

    document.getElementById("action-menu-btn").addEventListener("click", () => {
        if (state.config.menuUrl?.trim()) {
            window.open(state.config.menuUrl.trim(), "_blank", "noopener,noreferrer");
            return;
        }
        const dict = t();
        const items = dict.menus[state.config.type] || dict.menus.restaurant;
        document.getElementById("sample-menu-title").textContent =
            state.config.type === "detailing" ? dict.sampleMenuTitleDetailing : dict.sampleMenuTitleRestaurant;

        document.getElementById("sample-menu-list").innerHTML = items.map((item) => `
            <div class="py-3 flex items-start justify-between gap-3">
                <div>
                    <div class="text-xs sm:text-sm font-semibold">${item.name}</div>
                    <div class="text-[11px] mt-0.5" style="color: var(--modal-sub);">${item.desc}</div>
                </div>
                <div class="text-xs sm:text-sm font-bold accent-text whitespace-nowrap">${item.price}</div>
            </div>
        `).join("");
        document.getElementById("sample-menu-modal").classList.remove("hidden");
    });

    document.getElementById("action-wifi-btn").addEventListener("click", () => {
        document.getElementById("wifi-modal").classList.remove("hidden");
    });

    document.getElementById("copy-wifi-pwd-btn").addEventListener("click", function () {
        copyToClipboard(state.config.wifiPass || "", () => {
            this.textContent = t().copiedBtn;
            setTimeout(() => { this.textContent = t().wifiCopyBtn; }, 2000);
        });
    });

    document.querySelectorAll("[data-close]").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.getElementById(btn.dataset.close).classList.add("hidden");
            document.body.style.overflow = "";
        });
    });
}