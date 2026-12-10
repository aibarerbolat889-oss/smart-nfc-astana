import { DEFAULT_BLOCKS, buildShareableUrl, saveActiveConfig, subscribeToBusinesses } from './state.js';
import { copyToClipboard, showToast } from './ui.js';

const element = (id) => document.getElementById(id);

export function initDashboard({ edit, remove, logout }) {
    const dashboard = element("admin-dashboard");
    const list = element("dashboard-clients");
    const status = element("dashboard-status");
    const dialog = element("client-dialog");
    const form = element("client-form");
    const formStatus = element("client-form-status");
    const submit = form.querySelector('button[type="submit"]');
    const cancel = element("client-cancel");
    let unsubscribe;

    function button(label, action) {
        const control = document.createElement("button");
        control.type = "button";
        control.textContent = label;
        control.onclick = action;
        return control;
    }

    function render(clients) {
        status.textContent = clients.length ? "" : "Клиенттер әлі қосылмаған.";
        list.replaceChildren();
        for (const { companyId, name } of clients) {
            const card = document.createElement("article");
            card.className = "client-card";
            const title = document.createElement("h2");
            title.textContent = name;
            const id = document.createElement("p");
            id.textContent = `ID: ${companyId}`;
            const actions = document.createElement("div");
            actions.className = "cabinet-actions";
            actions.append(
                button("Ашу", () => edit(companyId)),
                button("NFC сілтемесі", () => copyToClipboard(buildShareableUrl(companyId))),
                button("Кабинет сілтемесі", () => copyToClipboard(buildShareableUrl(companyId, true))),
                button("Өшіру", async () => {
                    const message = await remove({ companyId, name });
                    if (message) status.textContent = message;
                })
            );
            card.append(title, id, actions);
            list.append(card);
        }
    }

    form.onsubmit = async (event) => {
        event.preventDefault();
        if (submit.disabled) return;
        const fields = Object.fromEntries(new FormData(form));
        const name = fields.name.trim();
        if (!name) {
            formStatus.textContent = "Мекеме атауын жазыңыз.";
            return;
        }
        const id = crypto.randomUUID().replaceAll("-", "");
        const gisUrl = fields.gisUrl.trim();
        const whatsapp = fields.whatsapp.trim();
        submit.disabled = true;
        cancel.disabled = true;
        formStatus.textContent = "Сақталып жатыр…";
        try {
            await saveActiveConfig({
                name, gisUrl, whatsapp,
                subtitle: fields.subtitle.trim(),
                type: fields.type, theme: "dark", accent: "#D4AF37", logo: "",
                bonusText: "", menuUrl: "", wifiName: "", wifiPass: "", instagramUrl: "",
                blocks: {
                    ...DEFAULT_BLOCKS,
                    showBonus: false, showRating: Boolean(gisUrl), showMenu: false,
                    showWifi: false, showInstagram: false, showWhatsapp: Boolean(whatsapp)
                }
            }, id, true);
            dialog.close();
            await edit(id, true);
        } catch {
            formStatus.textContent = "Мекемені сақтау мүмкін болмады.";
        } finally {
            submit.disabled = false;
            cancel.disabled = false;
        }
    };
    dialog.addEventListener("cancel", (event) => { if (submit.disabled) event.preventDefault(); });
    element("create-client").onclick = () => {
        form.reset();
        formStatus.textContent = "";
        dialog.showModal();
    };
    cancel.onclick = () => dialog.close();
    element("dashboard-logout").onclick = logout;

    return {
        show() {
            dashboard.hidden = false;
            status.textContent = "Клиенттер жүктеліп жатыр…";
            unsubscribe = subscribeToBusinesses(render, () => {
                status.textContent = "Клиенттер тізімі жүктелмеді.";
            });
        },
        hide() {
            unsubscribe?.();
            unsubscribe = null;
            list.replaceChildren();
            dashboard.hidden = true;
        }
    };
}

export function initOwnerPassword() {
    const dialog = element("owner-password-dialog");
    const form = element("owner-password-form");
    const status = element("owner-password-status");
    const submit = form.querySelector('button[type="submit"]');
    const cancel = element("owner-password-cancel");
    element("owner-password-open").onclick = () => dialog.showModal();
    cancel.onclick = () => dialog.close();
    dialog.addEventListener("cancel", (event) => { if (submit.disabled) event.preventDefault(); });
    dialog.addEventListener("close", () => {
        form.reset();
        status.textContent = "";
    });
    form.onsubmit = async (event) => {
        event.preventDefault();
        if (submit.disabled) return;
        const { currentPassword, newPassword, repeatPassword } = Object.fromEntries(new FormData(form));
        if (newPassword !== repeatPassword) {
            status.textContent = "Жаңа құпиясөздер сәйкес келмейді.";
            return;
        }
        submit.disabled = true;
        cancel.disabled = true;
        try {
            const user = firebase.auth().currentUser;
            if (!user?.email) throw new Error("session-required");
            const credential = firebase.auth.EmailAuthProvider.credential(user.email, currentPassword);
            await user.reauthenticateWithCredential(credential);
            await user.updatePassword(newPassword);
            dialog.close();
            showToast("Құпиясөз өзгертілді.");
        } catch (error) {
            status.textContent = ["auth/wrong-password", "auth/invalid-credential"].includes(error.code)
                ? "Қазіргі құпиясөзді тексеріңіз."
                : "Құпиясөзді өзгерту мүмкін болмады.";
        } finally {
            submit.disabled = false;
            cancel.disabled = false;
        }
    };
}
