import { webUrl, whatsappNumber, get2GisReviewLinks } from "./links.js";
import { state } from './state.js';

export const UI_TEXT = {
    kk: {
        bonusBadge: "Арнайы бонус / Сыйлық",
        rateTitle: "Қызмет көрсетуді бағалаңыз:",
        rateSub: "Сіздің пікіріңіз бізге күн сайын жақсаруға көмектеседі",
        pickStar: "Жұлдызшаны таңдаңыз ↑",
        yourRatingLow: (r) => `Сіздің бағаңыз: ${r} ★ (Пікір жазу үшін басыңыз)`,
        yourRatingHigh: (r) => `Керемет! Сіздің бағаңыз: ${r} ★`,
        modalRatingLow: (r) => `Таңдалған баға: ${r} ★`,
        modalRatingHigh: (r) => `Керемет! Таңдалған баға: ${r} ★`,
        modalReviewTitle: "Қызметті бағалау",
        modalReviewSub: "Пікіріңіз біз үшін өте маңызды",
        lowTitle: "Қызметімізді жақсартуға көмектесіңіз",
        lowSub: "Хабарламаңыз тікелей Сапа менеджері WhatsApp-ына жіберіледі:",
        tags: ["Қызмет көрсету", "Сапа / Дәм", "Тазалық", "Күту уақыты"],
        msgPlaceholder: "Ұсынысыңызды немесе ескертуіңізді осында жазыңыз...",
        waBtn: "WhatsApp арқылы Сапа менеджеріне жіберу",
        waCardTitle: "Кері байланыс / WhatsApp",
        waCardDesc: "Сапа менеджеріне хабарласу",
        waGreeting: (name, r) => `Сәлеметсіз бе! "${name}" мекемесіне кері байланыс${r ? ` (${r}★)` : ""}:`,
        waCategory: "Санаты",
        waDefaultMsg: "Қызмет көрсету бойынша ескертуім бар.",
        highTitle: "Жоғары бағаңызға рақмет! ⭐",
        highSub: "Дайын пікірді 1 батырмамен көшіріп, 2GIS-ке қойыңыз:",
        gisBtn: "⭐ 2GIS-те пікір қалдыру",
        gisWebBtn: "Браузерде ашу",
        copyBtn: "Көшіру",
        copiedBtn: "Көшірілді! ✓",
        copiedToast: "Көшірілді! ✓",
        copiedGisToast: "Мәтін көшірілді. Пікір өрісіне қойыңыз.",
        menuTitleDetailing: "Қызметтер прайс-парағы",
        menuTitleRestaurant: "Онлайн-мәзір / Прайс",
        menuDescExt: "Электронды мәзірді ашу ↗",
        menuDescSample: "Толық тізім мен бағаларды көру",
        sampleMenuTitleDetailing: "📋 Қызметтер прайсы (Үлгі)",
        sampleMenuTitleRestaurant: "📋 Онлайн-мәзір (Үлгі)",
        wifiTitle: "Wi-Fi-ға қосылу",
        wifiSub: (ssid) => `Тегін интернет • ${ssid}`,
        wifiNoPass: "Құпиясөзсіз",
        wifiQrHint: "Камерамен QR-кодты сканерлеңіз немесе құпиясөзді көшіріңіз",
        wifiSsidLabel: "Желі атауы (Wi-Fi):",
        wifiPwdLabel: "Құпиясөз:",
        wifiCopyBtn: "Құпиясөзді көшіру",
        igTitle: "Instagram парақшамыз",
        igDesc: "Жаңалықтар, акциялар және фотолар",
        reviews: {
            restaurant: [
                "Тағамдары өте дәмді, қызмет көрсету деңгейі жоғары! Міндетті түрде тағы келеміз ⭐",
                "Өте жайлы атмосфера, кофесі мен десерттері керемет. Барлығына ұсынамын!",
                "Қызмет көрсету өте жылдам, даяшылар сыпайы әрі ұқыпты. Барлығы көңілден шықты 👍"
            ],
            detailing: [
                "Көлікті өте мұқият әрі таза жуып берді! Күту залы жайлы, қызметкерлері сыпайы ⭐",
                "Химчистка мен полировка сапасы жоғары деңгейде, көлік жаңа күйіне келді. Рақмет!",
                "Жұмыстары өте сапалы, ешқандай із қалдырмай тазалайды. Барлығына ұсынамын 👍"
            ]
        },
        menus: {
            restaurant: [
                { name: "Капучино / Латте (300 мл)", desc: "Жаңа қуырылған дәндерден дайындалған кофе", price: "1 390 ₸" },
                { name: "Авторлық Тары-Раф", desc: "Қуырылған тары және кілегей дәмімен", price: "1 650 ₸" },
                { name: "Фирмалық Бургер", desc: "Мәрмәр сиыр еті, чеддер ірімшігі, картоп фри", price: "3 490 ₸" },
                { name: "Сан-Себастьян чизкейкі", desc: "Ыстық бельгиялық шоколадпен", price: "2 190 ₸" }
            ],
            detailing: [
                { name: "2-фазалы Комплекс (Седан)", desc: "Кузов, салон, кілемшелер, әйнектер", price: "4 500 ₸" },
                { name: "2-фазалы Комплекс (Кроссовер)", desc: "Толық кузов және салон тазалау", price: "5 500 ₸" },
                { name: "Толық салон химчисткасы", desc: "Орындықтар, төбе, еден және багажник", price: "35 000 ₸" },
                { name: "Кузов полировкасы + Керамика", desc: "Сызаттарды кетіру және қорғаныш қабат", price: "85 000 ₸" }
            ]
        }
    },
    ru: {
        bonusBadge: "Специальный бонус / Подарок",
        rateTitle: "Оцените наш сервис:",
        rateSub: "Ваш отзыв помогает нам становиться лучше каждый день",
        pickStar: "Выберите оценку ↑",
        yourRatingLow: (r) => `Ваша оценка: ${r} ★ (Нажмите, чтобы написать отзыв)`,
        yourRatingHigh: (r) => `Отлично! Ваша оценка: ${r} ★`,
        modalRatingLow: (r) => `Выбранная оценка: ${r} ★`,
        modalRatingHigh: (r) => `Отлично! Выбранная оценка: ${r} ★`,
        modalReviewTitle: "Оценка качества",
        modalReviewSub: "Ваше мнение очень важно для нас",
        lowTitle: "Помогите нам улучшить сервис",
        lowSub: "Ваше сообщение напрямую отправится менеджеру по качеству в WhatsApp:",
        tags: ["Обслуживание", "Качество / Вкус", "Чистота", "Время ожидания"],
        msgPlaceholder: "Напишите здесь ваше пожелание или замечание...",
        waBtn: "Отправить менеджеру по качеству в WhatsApp",
        waCardTitle: "Обратная связь / WhatsApp",
        waCardDesc: "Написать менеджеру по качеству",
        waGreeting: (name, r) => `Здравствуйте! Обратная связь по заведению "${name}"${r ? ` (${r}★)` : ""}:`,
        waCategory: "Категория",
        waDefaultMsg: "Есть замечание по качеству обслуживания.",
        highTitle: "Спасибо за высокую оценку! ⭐",
        highSub: "Скопируйте готовый отзыв в 1 клик и вставьте в 2GIS:",
        gisBtn: "⭐ Оставить отзыв в 2GIS",
        gisWebBtn: "Открыть в браузере",
        copyBtn: "Копировать",
        copiedBtn: "Скопировано! ✓",
        copiedToast: "Көшірілді! ✓",
        copiedGisToast: "Текст скопирован. Вставьте его в поле отзыва.",
        menuTitleDetailing: "Прайс-лист услуг",
        menuTitleRestaurant: "Онлайн-меню / Прайс",
        menuDescExt: "Открыть электронное меню ↗",
        menuDescSample: "Посмотреть полный список и цены",
        sampleMenuTitleDetailing: "📋 Прайс-лист услуг (Пример)",
        sampleMenuTitleRestaurant: "📋 Онлайн-меню (Пример)",
        wifiTitle: "Подключиться к Wi-Fi",
        wifiSub: (ssid) => `Бесплатный интернет • ${ssid}`,
        wifiNoPass: "Без пароля",
        wifiQrHint: "Отсканируйте QR-код камерой или скопируйте пароль",
        wifiSsidLabel: "Название сети (Wi-Fi):",
        wifiPwdLabel: "Пароль:",
        wifiCopyBtn: "Скопировать пароль",
        igTitle: "Наш Instagram",
        igDesc: "Новости, акции и фотографии",
        reviews: {
            restaurant: [
                "Очень вкусная кухня и вежливый персонал! Быстрая подача, обязательно вернемся ⭐",
                "Уютная атмосфера, отличный кофе и десерты. Всем рекомендую!",
                "Прекрасное обслуживание и приятные цены. Всё очень понравилось 👍"
            ],
            detailing: [
                "Отличная автомойка и детейлинг! Моют очень аккуратно, без разводов, рекомендую ⭐",
                "Химчистка и полировка на высшем уровне, машина как новая. Спасибо!",
                "Вежливый персонал, комфортная зона ожидания и быстрая работа. Вернусь снова 👍"
            ]
        },
        menus: {
            restaurant: [
                { name: "Капучино / Латте (300 мл)", desc: "Кофе из свежеобжаренных зёрен", price: "1 390 ₸" },
                { name: "Авторский Тары-Раф", desc: "Со вкусом жареного пшена и сливок", price: "1 650 ₸" },
                { name: "Фирменный Бургер", desc: "Мраморная говядина, сыр чеддер, картофель фри", price: "3 490 ₸" },
                { name: "Чизкейк Сан-Себастьян", desc: "С горячим бельгийским шоколадом", price: "2 190 ₸" }
            ],
            detailing: [
                { name: "2-фазный Комплекс (Седан)", desc: "Кузов, салон, коврики, стёкла", price: "4 500 ₸" },
                { name: "2-фазный Комплекс (Кроссовер)", desc: "Полная мойка кузова и чистка салона", price: "5 500 ₸" },
                { name: "Полная химчистка салона", desc: "Сиденья, потолок, пол и багажник", price: "35 000 ₸" },
                { name: "Полировка кузова + Керамика", desc: "Удаление царапин и защитное покрытие", price: "85 000 ₸" }
            ]
        }
    }
};

export function t() {
    return UI_TEXT[state.lang] || UI_TEXT.kk;
}

function hexToRgba(hex, alpha) {
    const clean = (hex || "#D4AF37").replace("#", "");
    if (clean.length !== 6) return `rgba(212, 175, 55, ${alpha})`;
    const [r, g, b] = [0, 2, 4].map(i => parseInt(clean.substring(i, i + 2), 16));
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getContrastColor(hex) {
    const clean = (hex || "#D4AF37").replace("#", "");
    if (clean.length !== 6) return "#09090B";
    const [r, g, b] = [0, 2, 4].map(i => parseInt(clean.substring(i, i + 2), 16));
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6 ? "#09090B" : "#FFFFFF";
}

function splitBrandTitle(fullName) {
    const clean = (fullName || "МЕКЕМЕ АТАУЫ").trim();
    const words = clean.split(/\s+/).filter(Boolean);
    if (words.length <= 1) {
        return { main: clean, sub: "" };
    }
    return {
        main: words[0],
        sub: words.slice(1).join(" ")
    };
}

export function applyDesignTokens(theme, accent) {
    const root = document.documentElement;
    const effectiveTheme = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", effectiveTheme);

    const validAccent = /^#[0-9A-Fa-f]{6}$/.test(accent) ? accent : "#D4AF37";
    root.style.setProperty("--accent", validAccent);
    root.style.setProperty("--accent-soft", hexToRgba(validAccent, effectiveTheme === "light" ? 0.12 : 0.15));
    root.style.setProperty("--accent-border", hexToRgba(validAccent, 0.42));
    root.style.setProperty("--accent-contrast", getContrastColor(validAccent));

    const themeBtn = document.getElementById("public-theme-toggle-btn");
    if (themeBtn) {
        themeBtn.textContent = effectiveTheme === "light" ? "🌙" : "☀️";
    }
}

export function showToast(msg) {
    const el = document.getElementById("toast-notification");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => el.classList.add("hidden"), 2400);
}

export function copyToClipboard(text, onSuccess) {
    const dict = t();
    const success = () => {
        showToast(dict.copiedToast);
        onSuccess?.();
    };
    const fallback = () => {
        const field = document.createElement("textarea");
        field.value = text;
        field.style.cssText = "position:fixed;opacity:0;";
        const activeDialog = document.querySelector("dialog[open]");
        (activeDialog || document.body).appendChild(field);
        field.select();
        try {
            if (document.execCommand("copy")) success();
        } finally {
            field.remove();
        }
    };
    if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).then(success).catch(fallback);
    } else {
        fallback();
    }
}

function getMonogram(name) {
    const words = (name || "NFC").trim().split(/\s+/).filter(Boolean);
    return words.length >= 2
        ? (words[0][0] + words[1][0]).toUpperCase()
        : (words[0] || "NF").substring(0, 2).toUpperCase();
}

function renderLangControls() {
    const isRu = state.lang === "ru";
    document.documentElement.lang = isRu ? "ru" : "kk";

    const kkBtn = document.getElementById("lang-kk-btn");
    const ruBtn = document.getElementById("lang-ru-btn");
    kkBtn.setAttribute("aria-pressed", String(!isRu));
    ruBtn.setAttribute("aria-pressed", String(isRu));
}

function renderQuickTags() {
    const container = document.getElementById("quick-tags-container");
    if (!container) return;
    const dict = t();
    container.innerHTML = "";

    dict.tags.forEach((tag) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.tag = tag;
        const isActive = state.selectedFeedbackTags.has(tag);
        btn.className = `quick-tag-btn text-xs font-medium px-3 py-1.5 rounded-xl border transition ${isActive ? "accent-soft-bg accent-text" : ""}`;
        btn.style.borderColor = "var(--modal-border)";
        if (!isActive) btn.style.color = "var(--modal-sub)";
        btn.textContent = tag;

        btn.addEventListener("click", () => {
            const active = state.selectedFeedbackTags.has(tag);
            active ? state.selectedFeedbackTags.delete(tag) : state.selectedFeedbackTags.add(tag);
            btn.classList.toggle("accent-soft-bg", !active);
            btn.classList.toggle("accent-text", !active);
            btn.style.color = !active ? "" : "var(--modal-sub)";
        });

        container.appendChild(btn);
    });
}

export function renderPage() {
    const cfg = state.config;
    const blocks = cfg.blocks || {};
    const dict = t();
    const activeTheme = state.userTheme || cfg.theme || "dark";

    applyDesignTokens(activeTheme, cfg.accent);
    renderLangControls();

    const isDetailing = cfg.type === "detailing";
    document.title = `${cfg.name} — Smart NFC`;

    const logoImg = document.getElementById("ui-logo-img");
    const logoMono = document.getElementById("ui-logo-monogram");
    logoMono.textContent = getMonogram(cfg.name);

    const logoUrl = cfg.logo?.trim();
    const showLogo = (visible) => {
        logoImg.classList.toggle("hidden", !visible);
        logoMono.classList.toggle("hidden", visible);
    };
    logoImg.onload = () => showLogo(true);
    logoImg.onerror = () => showLogo(false);
    if (logoUrl) {
        if (logoImg.getAttribute("src") !== logoUrl) {
            showLogo(false);
            logoImg.setAttribute("src", logoUrl);
        } else {
            showLogo(logoImg.complete && logoImg.naturalWidth > 0);
        }
    } else {
        logoImg.removeAttribute("src");
        showLogo(false);
    }

    const brandSplit = splitBrandTitle(cfg.name);
    document.getElementById("ui-name").textContent = brandSplit.main;
    const subEl = document.getElementById("ui-name-sub");
    if (brandSplit.sub) {
        subEl.textContent = brandSplit.sub;
        subEl.classList.remove("hidden");
    } else {
        subEl.classList.add("hidden");
    }
    document.getElementById("ui-subtitle").textContent = cfg.subtitle || "";

    const showBonus = blocks.showBonus !== false && Boolean(cfg.bonusText?.trim());
    const showRating = blocks.showRating !== false;
    document.getElementById("ui-bonus-badge").textContent = dict.bonusBadge;
    document.getElementById("ui-bonus-text").textContent = cfg.bonusText || "";
    document.getElementById("ui-bonus-card").classList.toggle("hidden", !showBonus);
    document.getElementById("ui-rating-card").classList.toggle("hidden", !showRating);
    document.getElementById("ui-feedback-card").classList.toggle("hidden", !showRating && !showBonus);

    document.getElementById("ui-rate-title").textContent = dict.rateTitle;
    document.getElementById("ui-rate-sub").textContent = dict.rateSub;

    if (state.selectedRating > 0) {
        const isLow = state.selectedRating <= 3;
        document.getElementById("rating-status").textContent = isLow
            ? dict.yourRatingLow(state.selectedRating)
            : dict.yourRatingHigh(state.selectedRating);
        document.getElementById("modal-rating-status").textContent = isLow
            ? dict.modalRatingLow(state.selectedRating)
            : dict.modalRatingHigh(state.selectedRating);
    } else {
        document.getElementById("rating-status").textContent = dict.pickStar;
    }

    document.getElementById("modal-review-title").textContent = dict.modalReviewTitle;
    document.getElementById("modal-review-sub").textContent = dict.modalReviewSub;
    document.getElementById("ui-low-title").textContent = dict.lowTitle;
    document.getElementById("ui-low-sub").textContent = dict.lowSub;
    document.getElementById("private-message-input").placeholder = dict.msgPlaceholder;
    document.getElementById("ui-wa-btn-text").textContent = dict.waBtn;
    document.getElementById("ui-wa-card-title").textContent = dict.waCardTitle;
    document.getElementById("ui-wa-card-desc").textContent = dict.waCardDesc;
    document.getElementById("ui-high-title").textContent = dict.highTitle;
    document.getElementById("ui-high-sub").textContent = dict.highSub;
    document.getElementById("ui-gis-btn-text").textContent = dict.gisBtn;

    // 3. Онлайн-мәзір / Прайс
    const menuBtn = document.getElementById("action-menu-btn");
    if (menuBtn) {
        menuBtn.classList.toggle("hidden", blocks.showMenu === false);
    }
    const gisBtn = document.getElementById("ui-gis-btn");
    const { preferredUrl, webReviewUrl } = get2GisReviewLinks(cfg.gisUrl, navigator.userAgent);
    if (preferredUrl) gisBtn.href = preferredUrl;
    else gisBtn.removeAttribute("href");
    gisBtn.classList.toggle("hidden", !preferredUrl);
    const webReviewBtn = document.getElementById("ui-gis-web-btn");
    if (webReviewUrl) webReviewBtn.href = webReviewUrl;
    else webReviewBtn.removeAttribute("href");
    webReviewBtn.classList.toggle("hidden", !webReviewUrl || !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent));
    webReviewBtn.textContent = dict.gisWebBtn;
    document.getElementById("send-wa-feedback-btn").disabled = !whatsappNumber(cfg.whatsapp);
    document.getElementById("ui-menu-title").textContent = isDetailing ? dict.menuTitleDetailing : dict.menuTitleRestaurant;
    document.getElementById("ui-menu-desc").textContent = webUrl(cfg.menuUrl) ? dict.menuDescExt : dict.menuDescSample;

    // 4. Wi-Fi
    document.getElementById("ui-wifi-title").textContent = dict.wifiTitle;
    document.getElementById("modal-wifi-title").innerHTML = `<span>📶</span> ${dict.wifiTitle}`;
    document.getElementById("modal-wifi-qr-hint").textContent = dict.wifiQrHint;
    document.getElementById("modal-wifi-ssid-label").textContent = dict.wifiSsidLabel;
    document.getElementById("modal-wifi-pwd-label").textContent = dict.wifiPwdLabel;
    document.getElementById("copy-wifi-pwd-btn").textContent = dict.wifiCopyBtn;

    const wifiBtn = document.getElementById("action-wifi-btn");
    if (blocks.showWifi !== false && cfg.wifiName?.trim()) {
        wifiBtn.classList.remove("hidden");
        document.getElementById("ui-wifi-sub").textContent = dict.wifiSub(cfg.wifiName);
        document.getElementById("modal-wifi-ssid").textContent = cfg.wifiName;
        document.getElementById("modal-wifi-pwd").textContent = cfg.wifiPass || dict.wifiNoPass;

    } else {
        wifiBtn.classList.add("hidden");
    }

    // 5. Instagram
    document.getElementById("ui-ig-title").textContent = dict.igTitle;
    document.getElementById("ui-ig-desc").textContent = dict.igDesc;
    const igBtn = document.getElementById("action-ig-btn");
    const instagramUrl = webUrl(cfg.instagramUrl);
    if (blocks.showInstagram !== false && instagramUrl) {
        igBtn.classList.remove("hidden");
        igBtn.href = instagramUrl;
    } else {
        igBtn.classList.add("hidden");
    }

    // 6. Кері байланыс / WhatsApp
    const waBtn = document.getElementById("action-wa-btn");
    if (blocks.showWhatsapp !== false && whatsappNumber(cfg.whatsapp)) {
        waBtn.classList.remove("hidden");
    } else {
        waBtn.classList.add("hidden");
    }

    const details = [
        ["business-info-address", cfg.address],
        ["business-info-hours", cfg.businessHours],
        ["business-info-note", cfg.infoNote]
    ];
    let hasDetails = false;
    for (const [id, value] of details) {
        const text = typeof value === "string" ? value.trim() : "";
        const row = document.getElementById(id);
        const content = row.lastElementChild || row;
        content.textContent = text;
        row.classList.toggle("hidden", !text);
        hasDetails ||= Boolean(text);
    }
    const businessInfo = document.getElementById("business-info");
    businessInfo.setAttribute("aria-label", state.lang === "ru" ? "О заведении" : "Мекеме туралы");
    businessInfo.classList.toggle("hidden", !hasDetails);

    renderQuickTags();
    renderReviewTemplates(gisBtn);
}

function renderReviewTemplates(gisBtn) {
    const container = document.getElementById("templates-container");
    container.innerHTML = "";
    const dict = t();
    const list = dict.reviews[state.config.type] || dict.reviews.restaurant;

    list.forEach((txt) => {
        const row = document.createElement("div");
        row.className = "themed-input p-3 rounded-2xl flex items-center justify-between gap-2.5";

        const p = document.createElement("p");
        p.className = "text-xs leading-relaxed";
        p.textContent = txt;

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "shrink-0 py-2 px-3 rounded-xl accent-soft-bg border accent-text text-[11px] font-bold transition whitespace-nowrap";
        copyBtn.textContent = dict.copyBtn;
        copyBtn.addEventListener("click", () => {
            copyToClipboard(txt, () => {
                copyBtn.textContent = dict.copiedBtn;
                if (gisBtn.hasAttribute("href")) {
                    showToast(dict.copiedGisToast);
                    gisBtn.click();
                }
                setTimeout(() => { copyBtn.textContent = t().copyBtn; }, 2500);
            });
        });

        row.append(p, copyBtn);
        container.appendChild(row);
    });
}