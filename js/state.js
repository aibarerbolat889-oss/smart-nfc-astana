import { STORAGE_KEYS, DEFAULT_CONFIG, DEFAULT_PIN, FIREBASE_CONFIG } from './config.js';

const USER_PREFS_KEYS = {
    LANG: "smart_nfc_user_lang_v1",
    THEME: "smart_nfc_user_theme_v1"
};

export const DEFAULT_BLOCKS = {
    showBonus: true,
    showRating: true,
    showMenu: true,
    showWifi: true,
    showInstagram: true,
    showWhatsapp: true
};

export function getSystemTheme() {
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
        return "light";
    }
    return "dark";
}

export function getInitialUserTheme() {
    try {
        const saved = localStorage.getItem(USER_PREFS_KEYS.THEME);
        if (saved === "light" || saved === "dark") return saved;
    } catch { }
    return getSystemTheme();
}

export function saveUserThemeOverride(theme) {
    state.userTheme = theme;
    try {
        localStorage.setItem(USER_PREFS_KEYS.THEME, theme);
    } catch { }
}

export function getInitialUserLang() {
    try {
        const saved = localStorage.getItem(USER_PREFS_KEYS.LANG);
        if (saved === "ru" || saved === "kk") return saved;
    } catch { }
    return "kk";
}

export function setUserLang(lang) {
    state.lang = lang === "ru" ? "ru" : "kk";
    try {
        localStorage.setItem(USER_PREFS_KEYS.LANG, state.lang);
    } catch { }
}

export const state = {
    config: { ...DEFAULT_CONFIG, blocks: { ...DEFAULT_BLOCKS } },
    lang: getInitialUserLang(),
    userTheme: getInitialUserTheme(),
    selectedRating: 0,
    selectedFeedbackTags: new Set(),
    isAdminUnlocked: false,
    uploadedDataUrlLogo: ""
};

let db = null;
let authReadyPromise = null;
let unsubscribeCloud = null;

const CYR_MAP = {
    'а': 'a', 'ә': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'ғ': 'g', 'д': 'd', 'е': 'e', 'ё': 'e',
    'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'қ': 'k', 'л': 'l', 'м': 'm', 'н': 'n',
    'ң': 'n', 'о': 'o', 'ө': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ұ': 'u',
    'ү': 'u', 'ф': 'f', 'х': 'h', 'һ': 'h', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'sch',
    'ъ': '', 'ы': 'y', 'і': 'i', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya'
};

export function slugifyCompanyName(name) {
    if (!name) return "";
    const translit = name.toLowerCase().split("").map((ch) => CYR_MAP[ch] ?? ch).join("");
    return translit
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 32);
}

export function getCompanyId() {
    const rawId = new URLSearchParams(window.location.search).get("id");
    if (!rawId) return "default";
    return rawId.toLowerCase().trim().replace(/[^a-z0-9-_]/g, "") || "default";
}

export function resolveCompanyId(cfg) {
    if (cfg && cfg.name) {
        const slug = slugifyCompanyName(cfg.name);
        if (slug) return slug;
    }
    return getCompanyId();
}

function normalizeBlocks(rawBlocks) {
    return {
        ...DEFAULT_BLOCKS,
        ...(rawBlocks && typeof rawBlocks === "object" ? rawBlocks : {})
    };
}

function packBlocksBitmask(blocks) {
    const b = normalizeBlocks(blocks);
    return (
        (b.showBonus ? 1 : 0) |
        (b.showRating ? 2 : 0) |
        (b.showMenu ? 4 : 0) |
        (b.showWifi ? 8 : 0) |
        (b.showInstagram ? 16 : 0) |
        (b.showWhatsapp ? 32 : 0)
    );
}

function unpackBlocksBitmask(mask) {
    if (typeof mask !== "number") return { ...DEFAULT_BLOCKS };
    return {
        showBonus: Boolean(mask & 1),
        showRating: Boolean(mask & 2),
        showMenu: Boolean(mask & 4),
        showWifi: Boolean(mask & 8),
        showInstagram: Boolean(mask & 16),
        showWhatsapp: Boolean(mask & 32)
    };
}

function packCompactConfig(cfg) {
    const safeLogo = (cfg.logo && !cfg.logo.startsWith("data:")) ? cfg.logo : "";
    return {
        t: cfg.type === "detailing" ? "d" : "r",
        m: cfg.theme === "light" ? "l" : "d",
        a: cfg.accent,
        l: safeLogo,
        n: cfg.name,
        s: cfg.subtitle,
        g: cfg.gisUrl,
        w: cfg.whatsapp,
        b: cfg.bonusText,
        u: cfg.menuUrl,
        wn: cfg.wifiName,
        wp: cfg.wifiPass,
        i: cfg.instagramUrl,
        k: packBlocksBitmask(cfg.blocks)
    };
}

function unpackCompactConfig(raw) {
    if (!raw || typeof raw !== "object") return {};
    if ("n" in raw || "t" in raw) {
        return {
            type: raw.t === "d" ? "detailing" : "restaurant",
            theme: raw.m === "l" ? "light" : "dark",
            accent: raw.a || DEFAULT_CONFIG.accent,
            logo: raw.l || "",
            name: raw.n || DEFAULT_CONFIG.name,
            subtitle: raw.s || "",
            gisUrl: raw.g || DEFAULT_CONFIG.gisUrl,
            whatsapp: raw.w || "",
            bonusText: raw.b || "",
            menuUrl: raw.u || "",
            wifiName: raw.wn || "",
            wifiPass: raw.wp || "",
            instagramUrl: raw.i || "",
            blocks: "k" in raw ? unpackBlocksBitmask(raw.k) : { ...DEFAULT_BLOCKS }
        };
    }
    return {
        ...raw,
        blocks: normalizeBlocks(raw.blocks)
    };
}

export function encodeConfigToBase64(cfgObj) {
    const jsonStr = JSON.stringify(packCompactConfig(cfgObj));
    const bytes = new TextEncoder().encode(jsonStr);
    let binStr = "";
    bytes.forEach((b) => { binStr += String.fromCharCode(b); });
    return btoa(binStr).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeBase64ToConfig(b64) {
    let norm = b64.replace(/-/g, "+").replace(/_/g, "/");
    while (norm.length % 4) norm += "=";
    const binStr = atob(norm);
    const bytes = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
    return unpackCompactConfig(JSON.parse(new TextDecoder().decode(bytes)));
}

export function buildShareableUrl(cfg) {
    const baseUrl = window.location.href.split("?")[0].split("#")[0];
    const targetId = resolveCompanyId(cfg);
    return `${baseUrl}?id=${targetId}`;
}

export function loadInitialConfig() {
    const companyId = getCompanyId();
    try {
        const saved = localStorage.getItem(`${STORAGE_KEYS.ACTIVE}_${companyId}`)
            || (companyId === "default" ? localStorage.getItem(STORAGE_KEYS.ACTIVE) : null);
        if (saved) {
            const parsed = JSON.parse(saved);
            state.config = {
                ...DEFAULT_CONFIG,
                ...parsed,
                blocks: normalizeBlocks(parsed.blocks)
            };
            return;
        }
    } catch (err) {
        console.warn("localStorage оқу қатесі:", err);
    }

    const cfgParam = new URLSearchParams(window.location.search).get("cfg");
    if (cfgParam) {
        try {
            const parsed = decodeBase64ToConfig(cfgParam);
            state.config = {
                ...DEFAULT_CONFIG,
                ...parsed,
                blocks: normalizeBlocks(parsed.blocks)
            };
        } catch (err) {
            console.error("URL cfg декодтау қатесі:", err);
        }
    }
}

export async function saveActiveConfig(cfg, explicitId = null) {
    const merged = {
        ...DEFAULT_CONFIG,
        ...cfg,
        blocks: normalizeBlocks(cfg.blocks)
    };
    state.config = merged;
    const companyId = explicitId || resolveCompanyId(merged);

    try {
        localStorage.setItem(`${STORAGE_KEYS.ACTIVE}_${companyId}`, JSON.stringify(merged));
        if (companyId === "default") {
            localStorage.setItem(STORAGE_KEYS.ACTIVE, JSON.stringify(merged));
        }
    } catch (err) {
        console.warn("localStorage сақтау қатесі:", err);
    }

    return await saveConfigToCloud(companyId, merged);
}

export function getSavedClients() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.CLIENTS)) || [];
    } catch { return []; }
}

export function setSavedClients(arr) {
    try { localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(arr)); } catch { }
}

export function getAdminPin() {
    try {
        const saved = localStorage.getItem(STORAGE_KEYS.PIN);
        return (saved && saved.trim().length >= 4) ? saved.trim() : DEFAULT_PIN;
    } catch { return DEFAULT_PIN; }
}

export function setAdminPin(newPin) {
    const clean = (newPin || "").trim();
    if (clean.length >= 4 && clean.length <= 24) {
        try { localStorage.setItem(STORAGE_KEYS.PIN, clean); } catch { }
    }
}

export function initFirebase() {
    if (!window.firebase || !FIREBASE_CONFIG?.apiKey) return false;
    if (!firebase.apps.length) {
        firebase.initializeApp(FIREBASE_CONFIG);
    }
    db = firebase.firestore();

    if (!authReadyPromise) {
        authReadyPromise = firebase.auth().signInAnonymously().catch((err) => {
            console.warn("Firebase Auth ескертуі:", err.message);
        });
    }
    return true;
}

export function subscribeToCloudConfig(onUpdate) {
    if (!db) return;
    if (unsubscribeCloud) {
        unsubscribeCloud();
        unsubscribeCloud = null;
    }

    const companyId = resolveCompanyId(state.config);
    const startListener = () => {
        unsubscribeCloud = db.collection("businesses").doc(companyId).onSnapshot((doc) => {
            if (!doc.exists) return;
            const cloudData = doc.data();
            const merged = {
                ...DEFAULT_CONFIG,
                ...cloudData,
                blocks: normalizeBlocks(cloudData.blocks)
            };
            state.config = merged;
            try {
                localStorage.setItem(`${STORAGE_KEYS.ACTIVE}_${companyId}`, JSON.stringify(merged));
                if (companyId === "default") {
                    localStorage.setItem(STORAGE_KEYS.ACTIVE, JSON.stringify(merged));
                }
            } catch { }
            onUpdate(state.config);
        }, (err) => {
            console.error("Firestore оқу қатесі:", err);
        });
    };

    if (authReadyPromise) {
        authReadyPromise.finally(startListener);
    } else {
        startListener();
    }
}

export async function saveConfigToCloud(companyId, configData) {
    if (!db || !companyId) return false;
    if (authReadyPromise) {
        await authReadyPromise;
    }
    try {
        const cleanData = {
            ...configData,
            blocks: normalizeBlocks(configData.blocks)
        };
        delete cleanData.updatedAt;
        await db.collection("businesses").doc(companyId).set({
            ...cleanData,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
        return true;
    } catch (err) {
        console.error("Firestore сақтау қатесі:", err);
        return false;
    }
}