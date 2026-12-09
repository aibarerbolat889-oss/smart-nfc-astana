import { TEMPLATES } from './config.js';
import {
    state, DEFAULT_BLOCKS, saveActiveConfig, buildShareableUrl,
    getSavedClients, setSavedClients, getAdminPin, setAdminPin
} from './state.js';
import { applyDesignTokens, renderPage, showToast, copyToClipboard } from './ui.js';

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
        type: state.config.type || "restaurant",
        theme: state.config.theme || "dark",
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
    document.getElementById("inp-admin-pin").value = getAdminPin();
    fillBlocksToForm(cfg.blocks);
    updateFormStyleControls(cfg);
}

function showGeneratedLink(cfg) {
    const shareUrl = buildShareableUrl(cfg);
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
        item.innerHTML = `
            <div class="min-w-0">
                <div class="text-xs font-bold truncate">${clientCfg.type === "detailing" ? "🚗" : "☕"} ${clientCfg.name} ${clientCfg.clientPass ? "🔐" : ""}</div>
                <div class="text-[10px] truncate" style="color: var(--text-secondary);">${clientCfg.subtitle || "Сақталған профиль"}</div>
            </div>
        `;

        const actions = document.createElement("div");
        actions.className = "flex items-center gap-1.5 shrink-0";

        const openBtn = document.createElement("button");
        openBtn.type = "button";
        openBtn.className = "py-1.5 px-2.5 rounded-xl accent-soft-bg border accent-text font-bold text-[10px] transition";
        openBtn.textContent = "Ашу";
        openBtn.onclick = async () => {
            if (clientCfg.clientPass) {
                const entered = prompt(`"${clientCfg.name}" клиентін ашу үшін құпиясөзді енгізіңіз:`);
                if (entered === null) return;
                if (entered.trim() !== clientCfg.clientPass) {
                    showToast("Қате құпиясөз! Ашылмады.");
                    return;
                }
            }

            const { clientPass: _ignored, ...cleanCfg } = clientCfg;
            await saveActiveConfig(cleanCfg);
            fillFormFromConfig(cleanCfg);
            renderPage();
            showGeneratedLink(cleanCfg);
            showToast(`"${cleanCfg.name}" жеке базаға жазылды ✓`);
        };

        const linkBtn = document.createElement("button");
        linkBtn.type = "button";
        linkBtn.className = "py-1.5 px-2.5 rounded-xl bg-emerald-500/15 text-emerald-500 font-bold text-[10px] transition";
        linkBtn.textContent = "Сілтеме";
        linkBtn.onclick = () => copyToClipboard(buildShareableUrl(clientCfg), () => showToast(`"${clientCfg.name}" сілтемесі көшірілді! ✓`));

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

function openAdminModal() {
    fillFormFromConfig(state.config);
    renderSavedClientsList();
    document.getElementById("generator-modal").classList.remove("hidden");
}

function requestAdminAccess() {
    if (state.isAdminUnlocked) return openAdminModal();
    const pinInput = document.getElementById("pin-code-input");
    pinInput.value = "";
    document.getElementById("pin-error-msg").classList.add("hidden");
    document.getElementById("pin-hint-reveal").classList.add("hidden");
    document.getElementById("pin-security-modal").classList.remove("hidden");
    setTimeout(() => pinInput.focus(), 100);
}

export function initAdminSystem() {
    let lockOpenTapCount = 0, lockOpenTapTimer = null;
    document.getElementById("security-lock-trigger").addEventListener("click", () => {
        lockOpenTapCount++;
        clearTimeout(lockOpenTapTimer);
        lockOpenTapTimer = setTimeout(() => { lockOpenTapCount = 0; }, 1500);
        if (lockOpenTapCount >= 5) {
            lockOpenTapCount = 0;
            requestAdminAccess();
        }
    });

    let tapCount = 0, tapTimer = null;
    document.getElementById("footer-brand-tap").addEventListener("click", () => {
        tapCount++;
        clearTimeout(tapTimer);
        tapTimer = setTimeout(() => { tapCount = 0; }, 1200);
        if (tapCount >= 5) { tapCount = 0; requestAdminAccess(); }
    });

    let lockTapCount = 0, lockTapTimer = null;
    document.getElementById("pin-modal-lock-icon").addEventListener("click", () => {
        lockTapCount++;
        clearTimeout(lockTapTimer);
        lockTapTimer = setTimeout(() => { lockTapCount = 0; }, 1500);
        if (lockTapCount >= 5) {
            lockTapCount = 0;
            const hintEl = document.getElementById("pin-hint-reveal");
            hintEl.textContent = `Құпиясөз: ${getAdminPin()}`;
            hintEl.classList.remove("hidden");
        }
    });

    document.getElementById("pin-verify-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("pin-code-input");
        if (input.value.trim() === getAdminPin()) {
            state.isAdminUnlocked = true;
            document.getElementById("pin-security-modal").classList.add("hidden");
            openAdminModal();
            showToast("Әкімші панелі ашылды 🔓");
        } else {
            const box = document.getElementById("pin-card-box");
            document.getElementById("pin-error-msg").classList.remove("hidden");
            box.classList.remove("animate-shake");
            void box.offsetWidth;
            box.classList.add("animate-shake");
            input.value = "";
        }
    });

    document.getElementById("lock-admin-btn").addEventListener("click", () => {
        state.isAdminUnlocked = false;
        document.getElementById("generator-modal").classList.add("hidden");
        showToast("Әкімші панелі құлыпталды 🔒");
    });

    document.getElementById("tpl-restaurant-btn").addEventListener("click", () => {
        state.config = { ...TEMPLATES.restaurant, blocks: { ...DEFAULT_BLOCKS } };
        fillFormFromConfig(state.config);
        renderPage();
    });

    document.getElementById("tpl-detailing-btn").addEventListener("click", () => {
        state.config = { ...TEMPLATES.detailing, blocks: { ...DEFAULT_BLOCKS } };
        fillFormFromConfig(state.config);
        renderPage();
    });

    ["dark", "light"].forEach(theme => {
        document.getElementById(`theme-${theme}-btn`).addEventListener("click", () => {
            state.config.theme = theme;
            applyDesignTokens(theme, state.config.accent);
            updateFormStyleControls(state.config);
        });
    });

    document.querySelectorAll("#accent-swatches button").forEach((sw) => {
        sw.addEventListener("click", () => {
            state.config.accent = sw.dataset.color;
            applyDesignTokens(state.config.theme, state.config.accent);
            updateFormStyleControls(state.config);
        });
    });

    document.getElementById("inp-accent-picker").addEventListener("input", (e) => {
        state.config.accent = e.target.value;
        applyDesignTokens(state.config.theme, state.config.accent);
        updateFormStyleControls(state.config);
    });

    document.getElementById("inp-logo-file").addEventListener("change", (e) => {
        if (!e.target.files[0]) return;
        compressLogoImage(e.target.files[0], (dataUrl) => {
            state.uploadedDataUrlLogo = dataUrl;
            document.getElementById("inp-logo-url").value = "";
            state.config.logo = dataUrl;
            renderPage();
            showToast("Логотип жүктелді ✓");
        });
    });

    document.getElementById("clear-logo-btn").addEventListener("click", () => {
        state.uploadedDataUrlLogo = "";
        document.getElementById("inp-logo-url").value = "";
        document.getElementById("inp-logo-file").value = "";
        state.config.logo = "";
        renderPage();
        showToast("Логотип өшірілді");
    });

    document.getElementById("apply-and-generate-btn").addEventListener("click", async function () {
        const rawPin = document.getElementById("inp-admin-pin").value.trim();
        if (rawPin.length < 4) {
            showToast("Құпиясөз кемінде 4 таңбадан тұруы керек!");
            return;
        }
        setAdminPin(rawPin);
        const newCfg = readFormToConfig();
        this.disabled = true;
        const cloudOk = await saveActiveConfig(newCfg);
        this.disabled = false;
        renderPage();
        showGeneratedLink(newCfg);
        showToast(cloudOk ? "Жеке базаға сақталды — барлығында жаңарады! ✓" : "Локальды сақталды (база ережесін тексеріңіз)");
    });

    document.getElementById("copy-nfc-url-btn").addEventListener("click", function () {
        copyToClipboard(document.getElementById("generated-url-output").value, () => {
            this.textContent = "Сілтеме көшірілді! ✓";
            setTimeout(() => { this.textContent = "🔗 NFC сілтемені көшіру"; }, 2200);
        });
    });

    document.getElementById("save-to-clients-btn").addEventListener("click", async () => {
        const cfgToSave = readFormToConfig();
        const list = getSavedClients();
        const existingIdx = list.findIndex((c) => c.name.toLowerCase() === cfgToSave.name.toLowerCase());
        const existingClient = existingIdx >= 0 ? list[existingIdx] : null;

        const clientPass = prompt(
            `"${cfgToSave.name}" клиентін қорғау үшін құпиясөз жазыңыз (кемі 4 таңба):`,
            existingClient?.clientPass || ""
        );

        if (clientPass === null) {
            showToast("Тізімге сақтау тоқтатылды");
            return;
        }

        const cleanPass = clientPass.trim();
        if (cleanPass.length < 4) {
            showToast("Құпиясөз кемінде 4 таңбадан тұруы керек!");
            return;
        }

        const securedClient = {
            ...cfgToSave,
            clientPass: cleanPass
        };

        await saveActiveConfig(cfgToSave);
        renderPage();
        showGeneratedLink(cfgToSave);

        if (existingIdx >= 0) {
            list[existingIdx] = securedClient;
        } else {
            list.unshift(securedClient);
        }

        setSavedClients(list);
        renderSavedClientsList();
        showToast(`"${cfgToSave.name}" құпиясөзбен сақталды! ✓`);
    });
}