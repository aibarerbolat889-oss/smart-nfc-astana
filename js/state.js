import { STORAGE_KEYS, DEFAULT_CONFIG, FIREBASE_CONFIG } from './config.js';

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
    cloudStatus: "loading",
    uploadedDataUrlLogo: ""
};

let db = null;

let unsubscribeCloud = null;

const CYR_MAP = {
    'а': 'a', 'ә': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'ғ': 'g', 'д': 'd', 'е': 'e', 'ё': 'e',
    'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'қ': 'k', 'л': 'l', 'м': 'm', 'н': 'n',
    'ң': 'n', 'о': 'o', 'ө': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ұ': 'u',
    'ү': 'u', 'ф': 'f', 'х': 'h', 'һ': 'h', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'sch',
    'ъ': '', 'ы': 'y', 'і': 'i', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya'
};

export function legacyCompanyId(name) {
    if (!name) return "default";
    const translit = name.toLowerCase().split("").map((ch) => CYR_MAP[ch] ?? ch).join("");
    return translit
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 32) || "default";
}

export function getCompanyId() {
    const rawId = new URLSearchParams(window.location.search).get("id");
    if (rawId === null) return "default";
    return /^[a-z0-9_-]+$/i.test(rawId) ? rawId.toLowerCase() : null;
}

function normalizeBlocks(rawBlocks) {
    return {
        ...DEFAULT_BLOCKS,
        ...(rawBlocks && typeof rawBlocks === "object" ? rawBlocks : {})
    };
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

export function decodeBase64ToConfig(b64) {
    let norm = b64.replace(/-/g, "+").replace(/_/g, "/");
    while (norm.length % 4) norm += "=";
    const binStr = atob(norm);
    const bytes = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
    return unpackCompactConfig(JSON.parse(new TextDecoder().decode(bytes)));
}

export function buildShareableUrl(companyId) {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    url.searchParams.set("id", companyId);
    return url.href;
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

function cacheConfig(companyId, config) {
    try {
        localStorage.setItem(`${STORAGE_KEYS.ACTIVE}_${companyId}`, JSON.stringify(config));
    } catch { }
}

export function getSavedClients() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.CLIENTS)) || [];
    } catch { return []; }
}

export function setSavedClients(arr) {
    try { localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(arr)); } catch { }
}

export function initFirebase() {
    if (!window.firebase) return false;
    try {
        if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
        db = firebase.firestore();
        return true;
    } catch (err) {
        console.error("Firebase:", err.code);
        return false;
    }
}

export async function signInAdmin(email, password) {
    if (!db) throw new Error("firebase-unavailable");
    const { user } = await firebase.auth().signInWithEmailAndPassword(email, password);
    try {
        const admin = await db.collection("admins").doc(user.uid).get();
        if (!admin.exists) throw new Error("admin-required");
    } catch (err) {
        await signOutAdmin();
        throw err;
    }
}

export async function signOutAdmin() {
    if (db) await firebase.auth().signOut();
}

export function subscribeToCloudConfig(onUpdate) {
    if (!db) {
        onUpdate("error");
        return;
    }
    unsubscribeCloud?.();
    const companyId = getCompanyId();
    if (!companyId) {
        onUpdate("missing");
        return;
    }
    unsubscribeCloud = db.collection("businesses").doc(companyId)
        .onSnapshot({ includeMetadataChanges: true }, (doc) => {
            if (doc.metadata.fromCache) return;
            if (!doc.exists) {
                onUpdate("missing");
                return;
            }
            state.config = {
                ...DEFAULT_CONFIG,
                ...doc.data(),
                blocks: normalizeBlocks(doc.data().blocks)
            };
            cacheConfig(companyId, state.config);
            onUpdate("ready");
        }, (err) => {
            console.error("Firestore оқу қатесі:", err.code);
            onUpdate("error");
        });
}

export async function saveActiveConfig(cfg, companyId, create = false) {
    if (!companyId || !db || !firebase.auth().currentUser || !state.isAdminUnlocked) {
        throw new Error("admin-required");
    }
    const ref = db.collection("businesses").doc(companyId);
    const data = {
        ...cfg,
        blocks: normalizeBlocks(cfg.blocks),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    await db.runTransaction(async (transaction) => {
        const existing = await transaction.get(ref);
        if (create && existing.exists) throw new Error("id-exists");
        transaction.set(ref, data, { merge: !create });
    });
    cacheConfig(companyId, cfg);
}
