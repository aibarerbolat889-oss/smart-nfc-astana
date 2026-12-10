import { TEMPLATES } from './config.js';
import {
    state, DEFAULT_BLOCKS, saveActiveConfig, buildShareableUrl,
    getSavedClients, setSavedClients, getCompanyId, signInAdmin, signOutAdmin, legacyCompanyId
} from './state.js';
import { applyDesignTokens, showToast, copyToClipboard } from './ui.js';

let editingId;
let draftDesign;
let creatingBusiness = false;
let canEditLoadedBusiness = false;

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
        wifiName: document.getElementById("inp-wifi-name").value.trim(),
        wifiPass: document.getElementById("inp-wifi-pass").value.trim(),
        instagramUrl: document.getElementById("inp-ig").value.trim(),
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
    document.getElementById("inp-wifi-name").value = cfg.wifiName || "";
    document.getElementById("inp-wifi-pass").value = cfg.wifiPass || "";
    document.getElementById("inp-ig").value = cfg.instagramUrl || "";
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

function renderSavedClientsList() {
    const clients = getSavedClients();
    const listEl = document.getElementById("saved-clients-list");

    if (clients.length === 0) {
        listEl.innerHTML = `<p class="text-[11px] text-center py-2" style="color: var(--text-muted);">Әзірге сақталған клиенттер жоқ</p>`;
        return;
    }

    listEl.innerHTML = "";
    clients.forEach((clientCfg, idx) => {
        const item = document.createElement("div");
        item.className = "themed-input p-3 rounded-2xl flex items-center justify-between gap-2";
        const companyId = clientCfg.companyId || legacyCompanyId(clientCfg.name);
        const details = document.createElement("div");
        details.className = "min-w-0";
        const name = document.createElement("div");
        name.className = "text-xs font-bold truncate";
        name.textContent = clientCfg.name;
        const subtitle = document.createElement("div");
        subtitle.className = "text-[10px] truncate";
        subtitle.textContent = clientCfg.subtitle || "Сақталған профиль";
        details.append(name, subtitle);
        item.append(details);

        const actions = document.createElement("div");
        actions.className = "flex items-center gap-1.5 shrink-0";

        const openBtn = document.createElement("button");
        openBtn.type = "button";
        openBtn.className = "py-1.5 px-2.5 rounded-xl accent-soft-bg border accent-text font-bold text-[10px] transition";
        openBtn.textContent = "Ашу";
        openBtn.onclick = () => window.location.assign(buildShareableUrl(companyId));

        const linkBtn = document.createElement("button");
        linkBtn.type = "button";
        linkBtn.className = "py-1.5 px-2.5 rounded-xl bg-emerald-500/15 text-emerald-500 font-bold text-[10px] transition";
        linkBtn.textContent = "Сілтеме";
        linkBtn.onclick = () => copyToClipboard(buildShareableUrl(companyId), () => showToast(`"${clientCfg.name}" сілтемесі көшірілді! ✓`));

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "py-1.5 px-2 rounded-xl bg-rose-500/15 text-rose-500 font-bold text-[10px] transition";
        delBtn.textContent = "✕";
        delBtn.onclick = () => {
            setSavedClients(getSavedClients().filter((_, i) => i !== idx));
            renderSavedClientsList();
            showToast("Өшірілді");
        };

        actions.append(openBtn, linkBtn, delBtn);
        item.appendChild(actions);
        listEl.appendChild(item);
    });
}

function startEditing(companyId, config, create = false) {
    editingId = companyId;
    creatingBusiness = create;
    canEditLoadedBusiness = create || state.cloudStatus === "ready";
    fillFormFromConfig(config);
    document.getElementById("editing-business-id").textContent = `Мекеме ID: ${companyId || "—"}`;
    document.getElementById("publish-status").textContent = "";
    document.getElementById("generated-link-box").classList.add("hidden");
}

function openAdminModal() {
    startEditing(getCompanyId(), state.config);
    renderSavedClientsList();
    document.getElementById("generator-modal").classList.remove("hidden");
}

function requestAdminAccess() {
    if (state.isAdminUnlocked) return openAdminModal();
    document.getElementById("pin-code-input").value = "";
    document.getElementById("pin-error-msg").classList.add("hidden");
    document.getElementById("pin-security-modal").classList.remove("hidden");
    document.getElementById("admin-email").focus();
}

export function initAdminSystem() {
    document.getElementById("security-lock-trigger").addEventListener("click", requestAdminAccess);

    document.getElementById("pin-verify-form").addEventListener("submit", async (event) => {
        event.preventDefault();
        const submit = event.currentTarget.querySelector('[type="submit"]');
        const input = document.getElementById("pin-code-input");
        const error = document.getElementById("pin-error-msg");
        submit.disabled = true;
        error.classList.add("hidden");
        try {
            await signInAdmin(document.getElementById("admin-email").value.trim(), input.value);
            state.isAdminUnlocked = true;
            document.getElementById("pin-security-modal").classList.add("hidden");
            openAdminModal();
        } catch (err) {
            console.error("Firebase Auth:", err.code || err.message);
            error.classList.remove("hidden");
        } finally {
            input.value = "";
            submit.disabled = false;
        }
    });

    document.getElementById("lock-admin-btn").addEventListener("click", async () => {
        state.isAdminUnlocked = false;
        document.getElementById("generator-modal").classList.add("hidden");
        try {
            await signOutAdmin();
        } catch {
            showToast("Аккаунттан шығу сәтсіз аяқталды.");
        }
    });

    document.getElementById("new-business-btn").addEventListener("click", () => {
        const bytes = crypto.getRandomValues(new Uint8Array(8));
        const id = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
        startEditing(id, {
            ...TEMPLATES.restaurant, name: "", subtitle: "", whatsapp: "", gisUrl: "",
            bonusText: "", wifiName: "", wifiPass: "", instagramUrl: ""
        }, true);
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
        compressLogoImage(e.target.files[0], (dataUrl) => {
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

    const lockBtn = document.getElementById("lock-admin-btn");
    const publishBtn = document.getElementById("apply-and-generate-btn");
    const saveClientBtn = document.getElementById("save-to-clients-btn");
    const newBusinessBtn = document.getElementById("new-business-btn");
    async function publish(saveToList) {
        const cfg = readFormToConfig();
        const status = document.getElementById("publish-status");
        const companyId = editingId;
        if (!canEditLoadedBusiness) {
            status.textContent = "Профиль жүктелмеді. NFC сілтемесін қайта ашыңыз немесе жаңа мекеме жасаңыз.";
            return;
        }
        const buttons = [publishBtn, saveClientBtn, newBusinessBtn, lockBtn];
        buttons.forEach((button) => { button.disabled = true; });
        document.getElementById("generated-link-box").classList.add("hidden");
        status.textContent = "Firestore-ға сақталып жатыр…";
        try {
            await saveActiveConfig(cfg, companyId, creatingBusiness);
            creatingBusiness = false;
            if (saveToList) {
                const list = getSavedClients().filter((client) =>
                    (client.companyId || legacyCompanyId(client.name)) !== companyId);
                list.unshift({ companyId, name: cfg.name, subtitle: cfg.subtitle });
                setSavedClients(list);
                renderSavedClientsList();
            }
            showGeneratedLink(companyId);
            status.textContent = "Firestore сақтауды растады. NFC сілтемесі дайын.";
        } catch (err) {
            console.error("Firestore сақтау қатесі:", err.code || err.message);
            status.textContent = err.code === "permission-denied"
                ? "Firestore жазуға рұқсат бермеді. Әкімші рұқсатын тексеріңіз."
                : "Сақтау сәтсіз аяқталды. Байланысты тексеріп, қайталаңыз.";
        } finally {
            buttons.forEach((button) => { button.disabled = false; });
        }
    }

    publishBtn.addEventListener("click", () => publish(false));
    saveClientBtn.addEventListener("click", () => publish(true));

    document.getElementById("copy-nfc-url-btn").addEventListener("click", function () {
        copyToClipboard(document.getElementById("generated-url-output").value, () => {
            this.textContent = "Сілтеме көшірілді! ✓";
            setTimeout(() => { this.textContent = "🔗 NFC сілтемені көшіру"; }, 2200);
        });
    });

}
