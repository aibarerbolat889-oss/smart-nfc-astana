import { nextExpiry, expiryLabel, planLabel } from "./subscription.js";
import { DEFAULT_BLOCKS, buildShareableUrl, saveActiveConfig, subscribeToBusinesses, watchPlans, changePlan, setSitePaused } from './state.js';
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
    let unsubscribe, unsubscribePlans;
    let clients = [], plans = new Map(), plansReady = false, processing = false;
    const search = element("client-search"), due = element("due-only");
    search.oninput = due.onchange = () => render();

    async function manage(id, name, plan, renew) {
        if (processing || !plansReady) return;
        const end = plan?.expiresAt?.toMillis();
        const next = nextExpiry(end);
        const action = renew ? `${end ? expiryLabel(end) : "Сынақ"} → ${expiryLabel(next)}`
            : plan?.paused ? "Өңдеуді қайта қосу" : "Өңдеуді тоқтату";
        if (!confirm(`${name} · ${id}\n${action}?`)) return;
        processing = true;
        try {
            const changes = renew ? { expiresAt: firebase.firestore.Timestamp.fromMillis(next), paused: false }
                : { paused: !plan?.paused };
            await changePlan(id, plan?.version || 0, changes, renew ? crypto.randomUUID() : null);
            status.textContent = "Қызмет күйі сақталды.";
        } catch { status.textContent = "Өзгеріс сақталмады. Тізімді тексеріп, қайталаңыз."; }
        finally { processing = false; }
    }

    function button(label, action) {
        const control = document.createElement("button");
        control.type = "button";
        control.textContent = label;
        control.onclick = action;
        return control;
    }

    function render() {
        status.textContent = clients.length ? "" : "Клиенттер әлі қосылмаған.";
        list.replaceChildren();
        for (const [index, { companyId, name, address, subtitle, sitePaused }] of clients.entries()) {
            const plan = plans.get(companyId);
            const number = String(index + 1).padStart(3, "0");
            if (due.checked && !(plan?.expiresAt?.toMillis() <= Date.now() + 7 * 86400000)) continue;
            if (![number, name, address, subtitle, companyId].join(" ").toLocaleLowerCase().includes(search.value.trim().toLocaleLowerCase())) continue;
            const card = document.createElement("article");
            card.className = "client-card";
            const title = document.createElement("h2");
            title.textContent = `${number} · ${name}`;
            const metadata = document.createElement("p");
            metadata.textContent = [address || subtitle, sitePaused && "Сайт тоқтатылған",
                plansReady && planLabel(plan)].filter(Boolean).join(" · ");
            card.append(title, metadata);
            const details = document.createElement("details");
            const summary = document.createElement("summary");
            summary.textContent = "Толық ID";
            const fullId = document.createElement("p");
            fullId.textContent = companyId;
            details.append(summary, fullId, button("ID көшіру", () => copyToClipboard(companyId)));
            card.append(details);
            const actions = document.createElement("div");
            actions.className = "cabinet-actions";
            actions.append(
                button("Ашу", () => edit(companyId)),
                button("NFC сілтемесі", () => copyToClipboard(buildShareableUrl(companyId))),
                button(sitePaused ? "Сайтты қайта қосу" : "Сайтты уақытша тоқтату", async () => {
                    if (processing) return;
                    const prompt = sitePaused ? "Қонақтарға сайтты қайта ашасыз ба?" : "Қонақтар үшін сайтты уақытша тоқтатасыз ба?";
                    if (!confirm(`${name} · ${companyId}\n${prompt}`)) return;
                    processing = true;
                    try {
                        await setSitePaused(companyId, !sitePaused);
                        status.textContent = sitePaused ? "Сайт қайта қосылды." : "Сайт уақытша тоқтатылды.";
                    } catch {
                        status.textContent = "Сайт күйін өзгерту мүмкін болмады. Байланыс пен рұқсатты тексеріңіз.";
                    } finally { processing = false; }
                }),
                button("Өшіру", async () => {
                    const message = await remove({ companyId, name });
                    if (message) status.textContent = message;
                })
            );
            if (plansReady) {
                actions.append(button("1 айға ұзарту", () => manage(companyId, name, plan, true)),
                    button(plan?.paused ? "Өңдеуді қосу" : "Өңдеуді тоқтату", () => manage(companyId, name, plan, false)));
            }
            card.append(actions);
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
            unsubscribePlans = watchPlans(data => { plans = data; plansReady = true; render(); },
                () => { plansReady = false; render(); status.textContent = "Қызмет мерзімдерін жүктеу мүмкін болмады."; });
            unsubscribe = subscribeToBusinesses(data => { clients = data; render(); }, () => {
                status.textContent = "Клиенттер тізімі жүктелмеді.";
            });
        },
        hide() {
            unsubscribePlans?.();
            plansReady = false; plans.clear(); clients = [];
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
