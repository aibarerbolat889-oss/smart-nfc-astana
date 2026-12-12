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
    editorRole: null,
    cloudStatus: "loading",
    uploadedDataUrlLogo: ""
};

let db = null;



export function getCabinetRoute() {
    const params = new URLSearchParams(window.location.search);
    if (params.has("id") || params.has("cfg")) return null;
    return params.has("owner") ? "owner" : "admin";
}

export function getCompanyId() {
    const params = new URLSearchParams(window.location.search);
    const rawId = getCabinetRoute() === "owner" ? params.get("owner") : params.get("id");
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

export function buildShareableUrl(companyId, owner = false) {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    url.searchParams.set(owner ? "owner" : "id", companyId);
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

export function subscribeToBusinesses(onUpdate, onError) {
    if (!db || state.editorRole !== "admin") return null;

    return db.collection("businesses").onSnapshot({ includeMetadataChanges: true }, (snapshot) => {
        if (snapshot.metadata.fromCache || state.editorRole !== "admin") return;
        const businesses = snapshot.docs
            .map((doc) => {
                const { name, subtitle, address, sitePaused } = doc.data();
                return { companyId: doc.id, name: name || doc.id, subtitle, address, sitePaused: sitePaused === true };
            })
            .sort((first, second) => first.name.localeCompare(second.name));
        onUpdate(businesses);
    }, onError);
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

export async function signInEditor(email, password) {
    if (!db) throw new Error("firebase-unavailable");
    const auth = firebase.auth();
    await auth.setPersistence(firebase.auth.Auth.Persistence.NONE);
    const { user } = await auth.signInWithEmailAndPassword(email, password);
    try {
        const route = getCabinetRoute();
        if (route === "admin") {
            const admin = await db.collection("admins").doc(user.uid).get({ source: "server" });
            if (!admin.exists) throw new Error("admin-required");
            return "admin";
        }

        const id = getCompanyId();
        if (route !== "owner" || !id) throw new Error("owner-required");
        const binding = await db.collection("businessOwners").doc(id).get({ source: "server" });
        if (binding.data()?.uid !== user.uid) throw new Error("owner-required");
        return "owner";
    } catch (err) {
        await signOutEditor();
        throw err;
    }
}

export async function signOutEditor() {
    if (db) await firebase.auth().signOut();
}

export async function loadBusinessForEditing(companyId) {
    const doc = await db.collection("businesses").doc(companyId).get({ source: "server" });
    return doc.exists ? profileConfig(doc.data()) : null;
}

function profileConfig(data) {
    return { ...DEFAULT_CONFIG, ...data, blocks: normalizeBlocks(data.blocks) };
}

export async function loadOwnerUid(companyId) {
    const doc = await db.collection("businessOwners").doc(companyId).get({ source: "server" });
    return doc.data()?.uid || "";
}

export async function saveOwnerUid(companyId, uid) {
    if (state.editorRole !== "admin") throw new Error("admin-required");
    const ref = db.collection("businessOwners").doc(companyId);
    if (uid) await ref.set({ uid });
    else await ref.delete();
}

export function subscribeToCloudConfig(onUpdate) {
    if (!db) {
        onUpdate("error");
        return;
    }
    const companyId = getCompanyId();
    if (!companyId) return onUpdate("missing");
    db.collection("businesses").doc(companyId).get({ source: "server" }).then((doc) => {
        if (!doc.exists) return onUpdate("missing");
        if (doc.data().sitePaused === true) return onUpdate("paused");
        state.config = profileConfig(doc.data());
        cacheConfig(companyId, state.config);
        onUpdate("ready");
    }).catch(error => onUpdate(error.code === "permission-denied" ? "paused" : "error"));
}

export async function setSitePaused(id, paused) {
    if (state.editorRole !== "admin") throw new Error("admin-required");
    await db.collection("businesses").doc(id).update({ sitePaused: paused });
}

export function previousProfile(id) {
    return db.collection("previousProfiles").doc(id).get({ source: "server" });
}

export function watchPlans(render, onError) {
    return db.collection("subscriptions").onSnapshot(snap => {
        render(new Map(snap.docs.map(doc => [doc.id, doc.data()])));
    }, onError);
}

export async function changePlan(id, expectedVersion, changes, receiptId) {
    const ref = db.collection("subscriptions").doc(id);
    await db.runTransaction(async tx => {
        const business = await tx.get(db.collection("businesses").doc(id));
        const plan = await tx.get(ref);
        if (!business.exists || (plan.data()?.version || 0) !== expectedVersion) throw new Error("stale");
        tx.set(ref, { paused: false, ...plan.data(), ...changes, version: expectedVersion + 1 });
        if (receiptId) tx.set(db.collection("renewals").doc(receiptId), {
            businessId: id, previous: plan.data()?.expiresAt || null, expiresAt: changes.expiresAt,
            at: firebase.firestore.FieldValue.serverTimestamp(), admin: firebase.auth().currentUser.uid
        });
    });
}

export async function saveActiveConfig(cfg, companyId, create = false, version = 0) {
    const canEdit = state.editorRole === "admin"
        || (state.editorRole === "owner" && !create && companyId === getCompanyId());
    if (!companyId || !db || !firebase.auth().currentUser || !canEdit) {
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
        if (!create && !existing.exists) throw new Error("missing-business");
        if (create) transaction.set(ref, data);
        else {
            if ((existing.data().version || 0) !== version) throw new Error("stale");
            transaction.set(db.collection("previousProfiles").doc(companyId), existing.data());
            transaction.set(ref, { ...data, version: version + 1 }, { merge: true });
        }
    });
    cacheConfig(companyId, cfg);
}

export async function deleteBusiness(companyId) {
    if (!db || !companyId || state.editorRole !== "admin") throw new Error("admin-required");
    const batch = db.batch();
    batch.delete(db.collection("businesses").doc(companyId));
    batch.delete(db.collection("businessOwners").doc(companyId));
    for (const group of ["previousProfiles", "subscriptions"]) batch.delete(db.collection(group).doc(companyId));
    await batch.commit();
    try {
        localStorage.removeItem(`${STORAGE_KEYS.ACTIVE}_${companyId}`);
    } catch { }
}
