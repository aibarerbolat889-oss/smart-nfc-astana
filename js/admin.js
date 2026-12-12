import { planLabel } from "./subscription.js";
import { MENU_IMAGE_LIMIT, compressMenuImage, menuImages } from "./menu.js";
import { TEMPLATES } from './config.js';
import {
    state, DEFAULT_BLOCKS, saveActiveConfig, buildShareableUrl,
    getCompanyId, getCabinetRoute, signInEditor, signOutEditor,
    previousProfile, loadBusinessForEditing, loadOwnerUid, saveOwnerUid, deleteBusiness
} from './state.js';
import { applyDesignTokens, showToast, copyToClipboard } from './ui.js';

import { initDashboard, initOwnerPassword } from './dashboard.js';

let editingId;
let editVersion = 0;
function ownerSection(section) {
    document.getElementById("apply-and-generate-btn").hidden = state.editorRole === "owner" && !section;
    document.querySelectorAll("[data-editor-group]").forEach(group => {
        group.hidden = state.editorRole === "owner" && group.dataset.editorGroup !== section;
    });
    document.querySelectorAll("[data-section]").forEach(button =>
        button.setAttribute("aria-pressed", String(button.dataset.section === section)));
}
let draftDesign;
let editRevision = 0;
let busy = false;
let draftMenuImages = [];

function renderMenuDraft() {
    const list = document.getElementById("menu-upload-list");
    list.replaceChildren();
    draftMenuImages.forEach((source, index) => {
        const row = document.createElement("li");
        row.className = "flex items-center gap-3 text-xs";
        const preview = document.createElement("img");
        preview.src = source;
        preview.alt = `Мәзірдің ${index + 1}-беті`;
        preview.className = "w-16 h-16 object-contain rounded-lg";
        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = `${index + 1}-суретті өшіру`;
        remove.onclick = () => {
            if (busy) return;
            draftMenuImages.splice(index, 1);
            renderMenuDraft();
        };
        row.append(preview, remove);
        list.append(row);
    });
}

function compressLogoImage(file, callback) {
    const reader = new FileReader();
    reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement("canvas");
            canvas.width = canvas.height = 140;
            const minSide = Math.min(img.width, img.height);
            canvas.getContext("2d").drawImage(
                img, (img.width - minSide) / 2, (img.height - minSide) / 2,
                minSide, minSide, 0, 0, 140, 140
            );
            callback(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
}

function readBlocksFromForm() {
    return {
        showBonus: Boolean(document.getElementById("blk-bonus")?.checked),
        showRating: Boolean(document.getElementById("blk-rating")?.checked),
        showMenu: Boolean(document.getElementById("blk-menu")?.checked),
        showWifi: Boolean(document.getElementById("blk-wifi")?.checked),
        showInstagram: Boolean(document.getElementById("blk-instagram")?.checked),
        showWhatsapp: Boolean(document.getElementById("blk-whatsapp")?.checked)
    };
}

function fillBlocksToForm(blocks) {
    const b = { ...DEFAULT_BLOCKS, ...(blocks || {}) };
    if (document.getElementById("blk-bonus")) document.getElementById("blk-bonus").checked = b.showBonus;
    if (document.getElementById("blk-rating")) document.getElementById("blk-rating").checked = b.showRating;
    if (document.getElementById("blk-menu")) document.getElementById("blk-menu").checked = b.showMenu;
    if (document.getElementById("blk-wifi")) document.getElementById("blk-wifi").checked = b.showWifi;
    if (document.getElementById("blk-instagram")) document.getElementById("blk-instagram").checked = b.showInstagram;
    if (document.getElementById("blk-whatsapp")) document.getElementById("blk-whatsapp").checked = b.showWhatsapp;
}

function readFormToConfig() {
    const urlLogo = document.getElementById("inp-logo-url").value.trim();
    return {
        type: draftDesign.type || "restaurant",
        theme: draftDesign.theme || "dark",
        accent: document.getElementById("inp-accent-picker").value || "#D4AF37",
        logo: urlLogo || state.uploadedDataUrlLogo,
        name: document.getElementById("inp-name").value.trim() || "МЕКЕМЕ АТАУЫ",
        subtitle: document.getElementById("inp-subtitle").value.trim(),
        gisUrl: document.getElementById("inp-gis").value.trim() || "https://2gis.kz",
        whatsapp: document.getElementById("inp-wa").value.trim(),
        bonusText: document.getElementById("inp-bonus").value.trim(),
        menuUrl: document.getElementById("inp-menu-url").value.trim(),
        menuText: document.getElementById("inp-menu-text").value.trim(),
        menuImages: draftMenuImages,
        wifiName: document.getElementById("inp-wifi-name").value.trim(),
        wifiPass: document.getElementById("inp-wifi-pass").value.trim(),
        instagramUrl: document.getElementById("inp-ig").value.trim(),
        address: document.getElementById("inp-address").value.trim(),
        businessHours: document.getElementById("inp-hours").value.trim(),
        infoNote: document.getElementById("inp-info-note").value.trim(),
        blocks: readBlocksFromForm()
    };
}

function updateFormStyleControls(cfg) {
    const isDet = cfg.type === "detailing";
    document.getElementById("tpl-detailing-btn").className = isDet
        ? "py-2.5 px-3 rounded-xl border accent-soft-bg accent-text text-xs font-bold transition flex items-center justify-center gap-1.5"
        : "py-2.5 px-3 rounded-xl themed-input text-xs font-bold transition flex items-center justify-center gap-1.5 opacity-70";
    document.getElementById("tpl-restaurant-btn").className = !isDet
        ? "py-2.5 px-3 rounded-xl border accent-soft-bg accent-text text-xs font-bold transition flex items-center justify-center gap-1.5"
        : "py-2.5 px-3 rounded-xl themed-input text-xs font-bold transition flex items-center justify-center gap-1.5 opacity-70";

    const isLight = cfg.theme === "light";
    document.getElementById("theme-light-btn").className = isLight
        ? "px-2.5 py-1 rounded-lg text-[11px] font-bold accent-bg transition"
        : "px-2.5 py-1 rounded-lg text-[11px] font-bold transition opacity-65";
    document.getElementById("theme-dark-btn").className = !isLight
        ? "px-2.5 py-1 rounded-lg text-[11px] font-bold accent-bg transition"
        : "px-2.5 py-1 rounded-lg text-[11px] font-bold transition opacity-65";

    document.getElementById("inp-accent-picker").value = cfg.accent || "#D4AF37";
    document.querySelectorAll("#accent-swatches button").forEach((sw) => {
        const isMatch = sw.dataset.color.toLowerCase() === (cfg.accent || "").toLowerCase();
        sw.style.borderColor = isMatch ? "var(--text-primary)" : "transparent";
        sw.style.transform = isMatch ? "scale(1.12)" : "scale(1)";
    });
}

function fillFormFromConfig(cfg) {
    state.uploadedDataUrlLogo = cfg.logo?.startsWith("data:") ? cfg.logo : "";
    document.getElementById("inp-logo-url").value = (cfg.logo && !cfg.logo.startsWith("data:")) ? cfg.logo : "";
    document.getElementById("inp-name").value = cfg.name || "";
    document.getElementById("inp-subtitle").value = cfg.subtitle || "";
    document.getElementById("inp-gis").value = cfg.gisUrl || "";
    document.getElementById("inp-wa").value = cfg.whatsapp || "";
    document.getElementById("inp-bonus").value = cfg.bonusText || "";
    document.getElementById("inp-menu-url").value = cfg.menuUrl || "";
    document.getElementById("inp-menu-text").value = cfg.menuText || "";
    document.getElementById("inp-wifi-name").value = cfg.wifiName || "";
    document.getElementById("inp-wifi-pass").value = cfg.wifiPass || "";
    document.getElementById("inp-ig").value = cfg.instagramUrl || "";
    document.getElementById("inp-address").value = cfg.address || "";
    document.getElementById("inp-hours").value = cfg.businessHours || "";
    document.getElementById("inp-info-note").value = cfg.infoNote || "";
    draftDesign = { ...cfg };
    fillBlocksToForm(cfg.blocks);
    updateFormStyleControls(cfg);
}

function showGeneratedLink(companyId) {
    const shareUrl = buildShareableUrl(companyId);
    document.getElementById("generated-url-output").value = shareUrl;
    const byteLen = new TextEncoder().encode(shareUrl).length;
    document.getElementById("nfc-bytes-badge").textContent = `${byteLen} байт (NTAG213: max 144 / NTAG215: max 504)`;
    document.getElementById("generated-link-box").classList.remove("hidden");
}

async function removeBusiness({ companyId, name }) {
    if (busy || state.editorRole !== "admin") return;
    if (!window.confirm(`«${name}» мекемесін (ID: ${companyId}) өшіру керек пе? Оның NFC сілтемесі енді ашылмайды.`)) return;

    const status = document.getElementById("publish-status");
    busy = true;
    status.textContent = "Мекеме өшіріліп жатыр…";
    try {
        await deleteBusiness(companyId);
        if (editingId === companyId) editingId = null;
        status.textContent = "Мекеме өшірілді.";
        return status.textContent;
    } catch (error) {
        status.textContent = error.code === "permission-denied"
            ? "Өшіруге рұқсат жоқ. Firestore ережелерін жаңартыңыз."
            : "Мекемені өшіру мүмкін болмады.";
        return status.textContent;
    } finally {
        busy = false;
    }
}

function startEditing(companyId, config) {
    const revision = ++editRevision;
    editingId = companyId;
    editVersion = config.version || 0;
    const owner = state.editorRole === "owner";
    document.getElementById("generator-modal").classList.toggle("owner-workspace", owner);
    document.getElementById("editor-subtitle").textContent = config.name || companyId;
    document.getElementById("owner-options").hidden = !owner;
    if (owner) {
        document.getElementById("owner-options").append(document.getElementById("owner-password-open"), document.getElementById("previous-profile"));
        document.getElementById("owner-options").open = false;
    }
    document.getElementById("editing-business-id").hidden = owner;
    ownerSection(null);
    document.getElementById("owner-shortcuts").hidden = state.editorRole !== "owner";
    document.getElementById("view-public").href = buildShareableUrl(companyId);
    draftMenuImages = menuImages(config.menuImages);
    document.getElementById("inp-menu-images").value = "";
    document.getElementById("menu-upload-status").textContent = "";
    renderMenuDraft();
    fillFormFromConfig(config);
    document.getElementById("inp-logo-file").value = "";
    document.getElementById("editing-business-id").textContent = `Мекеме ID: ${companyId || "—"}`;
    document.getElementById("publish-status").textContent = "";
    document.getElementById("generated-link-box").classList.add("hidden");

    const binding = document.getElementById("owner-binding");
    const uid = document.getElementById("owner-uid");
    const status = document.getElementById("owner-status");
    const showBinding = state.editorRole === "admin";
    binding.classList.toggle("hidden", !showBinding);
    binding.disabled = true;
    uid.value = "";
    status.textContent = "";
    if (!showBinding) return;

    status.textContent = "Рұқсат жүктеліп жатыр…";
    loadOwnerUid(companyId).then((value) => {
        if (revision !== editRevision) return;
        uid.value = value;
        binding.disabled = false;
        status.textContent = "";
    }).catch(() => {
        if (revision === editRevision) status.textContent = "Рұқсатты жүктеу мүмкін болмады.";
    });
}

async function selectBusiness(id, focusOwner = false) {
    if (busy || state.editorRole !== "admin") return;
    const status = document.getElementById("publish-status");
    busy = true;
    status.textContent = "Мекеме жүктеліп жатыр…";
    try {
        const config = await loadBusinessForEditing(id);
        if (!config) throw new Error("missing-business");
        startEditing(id, config);
        showEditor();
        if (focusOwner) document.getElementById("owner-binding").scrollIntoView({ block: "center" });
        else document.getElementById("inp-name").focus();
        return true;
    } catch {
        status.textContent = "Мекемені жүктеу мүмкін болмады.";
    } finally {
        busy = false;
    }
}

function showEditor() {
    const admin = state.editorRole === "admin";
    document.getElementById("editor-title").textContent = admin ? "Мекеме баптаулары" : "Мекеме иесінің кабинеті";
    document.getElementById("apply-and-generate-btn").textContent = admin ? "Сақтау және NFC сілтемесін көрсету" : "Өзгерістерді сақтау";
    document.getElementById("owner-password-open").classList.toggle("hidden", admin);
    document.querySelector('[data-close="generator-modal"]').classList.toggle("hidden", !admin);
    document.getElementById("generator-modal").classList.remove("hidden");
}

async function openOwnerEditor() {
    const id = getCompanyId();
    const config = id ? await loadBusinessForEditing(id) : null;
    if (!config) throw new Error("missing-business");
    const plan = await firebase.firestore().collection("subscriptions").doc(id).get({ source: "server" });
    const note = document.getElementById("owner-plan");
    note.textContent = planLabel(plan.data());
    note.hidden = false;
    startEditing(id, config);
    showEditor();
    const access = plan.data();
    const end = access?.expiresAt?.toMillis();
    const restricted = access?.paused || (end && Date.now() >= end + 7 * 86400000);
    for (const control of document.querySelectorAll("[data-section], #previous-profile, #apply-and-generate-btn")) {
        control.disabled = Boolean(restricted);
    }
}

export function initAdminSystem() {
    const route = getCabinetRoute();
    if (!route) return;
    const loginModal = document.getElementById("pin-security-modal");
    const dashboard = initDashboard({
        edit: async (id, focusOwner) => {
            if (!(await selectBusiness(id, focusOwner))) showToast("Мекемені жүктеу мүмкін болмады.");
        },
        remove: removeBusiness,
        logout: () => document.getElementById("lock-admin-btn").click()
    });
    initOwnerPassword();
    document.querySelectorAll("[data-section]").forEach(button =>
        button.onclick = () => ownerSection(button.dataset.section));
    document.getElementById("previous-profile").onclick = async () => {
        if (busy || !editingId || !confirm("Алдыңғы нұсқаны ашасыз ба? Сақталмаған өзгерістер ауыстырылады.")) return;
        busy = true;
        const status = document.getElementById("publish-status");
        try {
            const snap = await previousProfile(editingId);
            if (!snap.exists) { status.textContent = "Алдыңғы нұсқа әлі жоқ."; return; }
            const data = snap.data();
            fillFormFromConfig(data);
            draftMenuImages = menuImages(data.menuImages);
            renderMenuDraft();
            ownerSection("profile");
            status.textContent = "Алдыңғы нұсқа ашылды. Тексеріп, сақтаңыз.";
        } catch { status.textContent = "Нұсқа жүктелмеді. Қайталап көріңіз."; }
        finally { busy = false; }
    };
    document.getElementById("login-title").textContent = route === "admin"
        ? "Бас әкімшіге кіру" : "Мекеме иесінің кабинетіне кіру";
    document.querySelector('[data-close="pin-security-modal"]').classList.add("hidden");
    loginModal.classList.remove("hidden");

    document.getElementById("pin-verify-form").addEventListener("submit", async (event) => {
        event.preventDefault();
        const submit = event.currentTarget.querySelector('[type="submit"]');
        const input = document.getElementById("pin-code-input");
        const error = document.getElementById("pin-error-msg");
        if (busy) return;
        busy = true;
        submit.disabled = true;
        error.classList.add("hidden");
        try {
            state.editorRole = await signInEditor(document.getElementById("admin-email").value.trim(), input.value);
            if (route === "admin") dashboard.show();
            else await openOwnerEditor();
            document.getElementById("pin-security-modal").classList.add("hidden");
        } catch (err) {
            if (state.editorRole) await signOutEditor().catch(() => {});
            state.editorRole = null;
            console.error("Firebase Auth:", err.code || err.message);
            error.classList.remove("hidden");
        } finally {
            input.value = "";
            submit.disabled = false;
            busy = false;
        }
    });

    document.getElementById("lock-admin-btn").addEventListener("click", async () => {
        if (busy) return;
        busy = true;
        dashboard.hide();
        ++editRevision;
        state.editorRole = null;
        document.getElementById("admin-email").value = "";
        document.getElementById("generator-modal").classList.add("hidden");
        try {
            await signOutEditor();
            loginModal.classList.remove("hidden");
        } catch {
            showToast("Аккаунттан шығу сәтсіз аяқталды.");
        } finally {
            busy = false;
        }
    });

    document.getElementById("save-owner-btn").addEventListener("click", async () => {
        if (busy || !editingId || state.editorRole !== "admin") return;
        const fieldset = document.getElementById("owner-binding");
        const status = document.getElementById("owner-status");
        const uid = document.getElementById("owner-uid").value.trim();
        busy = true;
        fieldset.disabled = true;
        status.textContent = "Рұқсат сақталып жатыр…";
        try {
            await saveOwnerUid(editingId, uid);
            status.textContent = uid ? "Иесінің рұқсаты сақталды." : "Иесінің рұқсаты алынды.";
        } catch {
            status.textContent = "Рұқсатты сақтау мүмкін болмады.";
        } finally {
            fieldset.disabled = false;
            busy = false;
        }
    });

    document.getElementById("tpl-restaurant-btn").addEventListener("click", () => {
        fillFormFromConfig({ ...readFormToConfig(), type: "restaurant", accent: TEMPLATES.restaurant.accent });
    });

    document.getElementById("tpl-detailing-btn").addEventListener("click", () => {
        fillFormFromConfig({ ...readFormToConfig(), type: "detailing", accent: TEMPLATES.detailing.accent });
    });

    ["dark", "light"].forEach(theme => {
        document.getElementById(`theme-${theme}-btn`).addEventListener("click", () => {
            draftDesign.theme = theme;
            applyDesignTokens(theme, draftDesign.accent);
            updateFormStyleControls(draftDesign);
        });
    });

    document.querySelectorAll("#accent-swatches button").forEach((sw) => {
        sw.addEventListener("click", () => {
            draftDesign.accent = sw.dataset.color;
            applyDesignTokens(draftDesign.theme, draftDesign.accent);
            updateFormStyleControls(draftDesign);
        });
    });

    document.getElementById("inp-accent-picker").addEventListener("input", (e) => {
        draftDesign.accent = e.target.value;
        applyDesignTokens(draftDesign.theme, draftDesign.accent);
        updateFormStyleControls(draftDesign);
    });

    document.getElementById("inp-logo-file").addEventListener("change", (e) => {
        if (!e.target.files[0]) return;
        const revision = editRevision;
        compressLogoImage(e.target.files[0], (dataUrl) => {
            if (revision !== editRevision) return;
            state.uploadedDataUrlLogo = dataUrl;
            document.getElementById("inp-logo-url").value = "";
            showToast("Логотип жүктелді ✓");
        });
    });

    document.getElementById("clear-logo-btn").addEventListener("click", () => {
        state.uploadedDataUrlLogo = "";
        document.getElementById("inp-logo-url").value = "";
        document.getElementById("inp-logo-file").value = "";
        showToast("Логотип өшірілді");
    });

    const upload = document.getElementById("inp-menu-images");
    upload.addEventListener("change", async () => {
        const files = Array.from(upload.files);
        upload.value = "";
        if (busy || !files.length) return;
        const status = document.getElementById("menu-upload-status");
        if (files.length + draftMenuImages.length > MENU_IMAGE_LIMIT) {
            status.textContent = "Барлығы 5 суретке дейін қосуға болады.";
            return;
        }
        busy = true;
        upload.disabled = true;
        status.textContent = "Суреттер өңделіп жатыр…";
        try {
            const images = await Promise.all(files.map(compressMenuImage));
            draftMenuImages.push(...images);
            document.getElementById("blk-menu").checked = true;
            renderMenuDraft();
            status.textContent = "Суреттер қосылды. Өзгерістерді сақтаңыз.";
        } catch {
            status.textContent = "Сурет ашылмады. 20 МБ-тан кіші JPG, PNG немесе WebP файлын қолданыңыз.";
        } finally {
            upload.disabled = false;
            busy = false;
        }
    });
    for (const id of ["inp-menu-text", "inp-menu-url"]) {
        document.getElementById(id).addEventListener("input", (event) => {
            if (event.target.value.trim()) document.getElementById("blk-menu").checked = true;
        });
    }

    const lockBtn = document.getElementById("lock-admin-btn");
    const publishBtn = document.getElementById("apply-and-generate-btn");
    async function publish() {
        if (busy || !state.editorRole) return;
        const cfg = readFormToConfig();
        const status = document.getElementById("publish-status");
        const companyId = editingId;
        if (!companyId) {
            status.textContent = "Профиль жүктелмеді. NFC сілтемесін қайта ашыңыз немесе жаңа мекеме жасаңыз.";
            return;
        }
        if (!navigator.onLine) {
            status.textContent = "Интернет жоқ. Өзгерістер сақталмады. Байланыс қосылғанда қайта басыңыз.";
            return;
        }
        busy = true;
        const buttons = [publishBtn, lockBtn];
        buttons.forEach((button) => { button.disabled = true; });
        document.getElementById("generated-link-box").classList.add("hidden");
        status.textContent = "Firestore-ға сақталып жатыр…";
        try {
            await saveActiveConfig(cfg, companyId, false, editVersion);
            editVersion++;
            if (state.editorRole === "admin") showGeneratedLink(companyId);
            status.textContent = "Өзгерістер сақталды.";
        } catch (err) {
            console.error("Firestore сақтау қатесі:", err.code || err.message);
            status.textContent = err.message === "stale" ? "Деректер басқа терезеде өзгерді. Мәтінді көшіріп, кабинетті қайта ашыңыз." : err.code === "permission-denied"
                ? "Жазуға рұқсат берілмеді. Аккаунттың осы мекемеге рұқсатын тексеріңіз."
                : "Сақтау сәтсіз аяқталды. Байланысты тексеріп, қайталаңыз.";
        } finally {
            buttons.forEach((button) => { button.disabled = false; });
            busy = false;
        }
    }

    publishBtn.addEventListener("click", publish);

    document.getElementById("copy-nfc-url-btn").addEventListener("click", function () {
        copyToClipboard(document.getElementById("generated-url-output").value, () => {
            this.textContent = "Сілтеме көшірілді! ✓";
            setTimeout(() => { this.textContent = "🔗 NFC сілтемені көшіру"; }, 2200);
        });
    });

}
