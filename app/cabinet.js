import {
  app,
  $,
  all,
  btn,
  tr,
  lang,
  icon,
  only,
  safe as esc,
  languages,
  setLanguage,
  read,
  store,
  ask,
  modal,
  copy,
  link,
  toast,
  failed,
  loading,
  retry,
  stack,
  events,
  validId,
  back,
} from "./core.js";
import * as db from "./db.js";
let admin,
  clients = [],
  edit,
  ready,
  search = "",
  filter = "",
  sort = "az";
const logout = () => tr("Шығу", "Выйти", "Sign out"),
  stats = () => tr("Статистика", "Статистика", "Statistics");
const header = () =>
  `<header class="row bar"><strong><img src="./assets/mark.svg" alt="" width="36" height="36">Smart NFC</strong><div class="row">${languages()}${only("theme", "theme", tr("Түсті ауыстыру", "Сменить тему", "Switch theme"))}${btn("logout", logout(), "quiet")}</div></header>`;
const action = (k, run, root = app) => {
  const b = $('[data-act="' + k + '"]', root);
  if (b) b.onclick = run;
};
const setMode = (mode) => (document.documentElement.dataset.mode = mode);
function controls() {
  action("theme", () => {
    const mode =
      document.documentElement.dataset.mode === "dark" ? "light" : "dark";
    setMode(mode);
    store("cabinetMode", mode);
  });
  $(".language", app).onchange = (e) => {
    setLanguage(e.target.value);
    if (edit) edit.translate();
    else if ($(".dashboard")) dashboard();
    else loginForm();
  };
  action("logout", () => exit(true));
}
async function exit(quit = false) {
  if (edit && !(await edit.leave())) return;
  edit?.destroy();
  edit = null;
  if (!quit && admin) return loadClients();
  await db.signOut();
  location.replace(admin ? location.pathname : link(ownerId));
}
let ownerId;
export function login(id) {
  history.scrollRestoration = "manual";
  ownerId = id;
  admin = id === null;
  setMode(
    read("cabinetMode") ||
      (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"),
  );
  ready = db.init().then(
    () => true,
    () => false,
  );
  loginForm();
  addEventListener("beforeunload", (e) => {
    if (edit?.dirty()) {
      e.preventDefault();
      e.returnValue = true;
    }
  });
  addEventListener("popstate", () => {
    if (stack.length) {
      const d = stack.at(-1);
      if (!d.dataset.busy) d.close();
    } else if (edit) exit();
    else return;
    history.pushState({ cabinet: true }, "");
  });
}
function loginForm() {
  const title = admin
    ? tr("Бас әкімші", "Администратор", "Administrator")
    : tr("Жеке кабинет", "Личный кабинет", "Business login");
  app.innerHTML = `<section class="login panel"><div class="row"><strong><img src="./assets/mark.svg" alt="" width="40" height="40">Smart NFC</strong>${languages()}</div><h1>${title}</h1><form class="stack"><label>Email<input name="email" type="email" autocomplete="username" required></label><label>${tr("Құпиясөз", "Пароль", "Password")}<input name="password" type="password" autocomplete="current-password" required></label>${btn("reveal", tr("Құпиясөзді көрсету", "Показать пароль", "Show password"), "quiet", "eye")}<p role="alert"></p><button class="primary">${tr("Кіру", "Войти", "Sign in")}</button></form>${admin ? "" : btn("return", back(), "quiet", "back")}</section>`;
  controls();
  const form = $("form", app),
    pass = form.elements.password;
  action("return", () => location.replace(link(ownerId)));
  action("reveal", (e) => {
    pass.type = pass.type === "password" ? "text" : "password";
    e.currentTarget.setAttribute("aria-pressed", pass.type === "text");
  });
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (form.inert) return;
    const status = $("[role=alert]", form);
    status.textContent = loading();
    form.inert = true;
    $(".language").disabled = true;
    try {
      if (!(await ready)) {
        status.textContent = failed();
        status.append(document.createElement("br"));
        status.insertAdjacentHTML("beforeend", btn("reload", retry()));
        action("reload", () => location.reload());
        return;
      }
      await db.signIn(form.elements.email.value.trim(), pass.value, ownerId);
      history.pushState({ cabinet: true }, "");
      if (admin) await loadClients();
      else await open(ownerId);
    } catch {
      status.textContent = tr(
        "Email, құпиясөз және мекемеге кіру рұқсатын тексеріңіз.",
        "Проверьте почту, пароль и доступ к заведению.",
        "Check your email, password and business access.",
      );
    } finally {
      pass.value = "";
      form.inert = false;
      $(".language", app)?.removeAttribute("disabled");
    }
  };
}
async function loadClients() {
  app.innerHTML = `<div class="login panel">${loading()}</div>`;
  try {
    clients = await db.allClients();
    dashboard();
  } catch {
    app.innerHTML = `<div class="login panel">${failed()}${btn("retry", retry())}${btn("logout", logout())}</div>`;
    action("retry", loadClients);
    action("logout", () => exit(true));
  }
}
function dashboard() {
  const paused = clients.filter((c) => c.sitePaused).length,
    active = tr("Белсенді", "Активные", "Active"),
    off = tr("Тоқтатылған", "Приостановлены", "Suspended"),
    find = tr(
      "Атау, мекенжай немесе ID",
      "Название, адрес или ID",
      "Name, address or ID",
    );
  app.innerHTML = `<section class="dashboard stack">${header()}<div class="row"><h1>${tr("Мекемелер", "Заведения", "Businesses")} · ${clients.length}</h1>${btn("add", tr("+ Мекеме қосу", "+ Добавить заведение", "+ Add business"), "primary")}</div>
 <div class="overview"><div>${active}<b>${clients.length - paused}</b></div><div>${off}<b>${paused}</b></div><div>${stats()}<b>${clients.filter((c) => c.statsEnabled).length}</b></div></div>
 <div class="filters"><input type="search" aria-label="${find}" placeholder="${find}" value="${esc(search)}"><select aria-label="${tr("Сүзгі", "Фильтр", "Filter")}" id="filter"><option value="">${tr("Барлығы", "Все", "All")}</option><option value="active">${active}</option><option value="paused">${off}</option><option value="stats">${stats()}</option></select><select aria-label="${tr("Реті", "Сортировка", "Sort")}" id="sort"><option value="az">A → Z</option><option value="za">Z → A</option><option value="id">ID</option></select></div><div class="clients"></div></section>`;
  controls();
  action("add", () => open(null));
  $("#filter").value = filter;
  $("#sort").value = sort;
  $("input", app).oninput = (e) => {
    search = e.target.value;
    list();
  };
  $("#filter").onchange = (e) => {
    filter = e.target.value;
    list();
  };
  $("#sort").onchange = (e) => {
    sort = e.target.value;
    list();
  };
  list();
}
function list() {
  const rows = clients.filter(
    (c) =>
      [c.id, c.name, c.subtitle, c.address]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase().trim()) &&
      (!filter ||
        (filter === "stats"
          ? c.statsEnabled
          : filter === "paused"
            ? c.sitePaused
            : !c.sitePaused)),
  );
  rows.sort((a, b) =>
    sort === "id"
      ? a.id.localeCompare(b.id)
      : String(a.name).localeCompare(String(b.name), lang) *
        (sort === "az" ? 1 : -1),
  );
  const box = $(".clients");
  box.innerHTML =
    rows
      .map(
        (c) =>
          `<article class="panel"><div class="row"><b class="badge ${c.sitePaused ? "off" : ""}">${c.sitePaused ? tr("Тоқтатылған", "Приостановлено", "Suspended") : tr("Белсенді", "Активно", "Active")}</b>${c.statsEnabled ? icon("stats") : ""}</div><h2>${esc(c.name)}</h2><small>${esc(c.address || c.subtitle)} · ID ${esc(c.id)}</small><div class="row">${btn("open", tr("Ашу", "Открыть", "Edit"), "primary")}${btn("links", "NFC / QR", "", "link")}</div><details><summary>${tr("Басқару", "Управление", "Manage")}</summary><div class="stack">${btn("stats", stats() + " · " + (c.statsEnabled ? tr("Өшіру", "Отключить", "Disable") : tr("Қосу", "Включить", "Enable")))}${btn("pause", c.sitePaused ? tr("Қайта ашу", "Возобновить", "Resume") : tr("Уақытша тоқтату", "Приостановить", "Suspend"))}${btn("duplicate", tr("Көшірме жасау", "Создать копию", "Duplicate"))}${btn("remove", tr("Мекемені жою", "Удалить заведение", "Delete business"), "danger")}</div></details></article>`,
      )
      .join("") ||
    tr("Мекеме табылмады", "Заведений нет", "No businesses found");
  all("article", box).forEach((el, i) => {
    const c = rows[i];
    action("open", () => open(c.id), el);
    action("links", () => showLinks(c.id), el);
    action("duplicate", () => open(c.id, true), el);
    for (const [k, field] of [
      ["stats", "statsEnabled"],
      ["pause", "sitePaused"],
      ["remove", null],
    ])
      action(
        k,
        async (e) => {
          const label = e.currentTarget.textContent,
            warning = field
              ? ""
              : tr(
                  " NFC сілтемесі де жұмысын тоқтатады.",
                  " Ссылка NFC перестанет работать.",
                  " The NFC link will stop working.",
                );
          if (
            !(await ask(
              c.name + " · " + c.id + " — " + label + "?" + warning,
              label,
              !field,
            ))
          )
            return;
          app.inert = true;
          try {
            if (field) {
              await db.ref(c.id).update({ [field]: !c[field] });
              c[field] = !c[field];
            } else {
              await db.remove(c.id);
              clients = clients.filter((item) => item !== c);
            }
            dashboard();
            toast(tr("Сақталды", "Сохранено", "Saved"));
          } catch {
            toast(failed());
          } finally {
            app.inert = false;
          }
        },
        el,
      );
  });
}
async function open(id, duplicate = false) {
  if (app.inert) return;
  app.inert = true;
  try {
    const [{ editor }, data, binding] = await Promise.all([
      import("./editor.js"),
      id ? db.get(id) : {},
      admin && id && !duplicate ? db.get(id, "businessOwners") : null,
    ]);
    if (!data) throw Error("missing");
    if (duplicate) {
      data.name += " (2)";
      data.wifiPass = data.wifiName = "";
      data.menuImages = [];
      data.statsEnabled = false;
      id = null;
    }
    edit = editor({
      id,
      data,
      uid: binding?.uid || "",
      admin,
      header,
      controls,
      exit,
      showLinks,
      statistics,
    });
    scrollTo(0, 0);
  } catch {
    toast(failed());
    if (!admin) throw Error("login");
  } finally {
    app.inert = false;
  }
}
export async function showLinks(id) {
  const d = modal(
    "NFC / QR",
    `<small>ID · ${esc(id)}</small>${btn("id", tr("ID көшіру", "Копировать ID", "Copy ID"))}<label>NFC<input readonly value="${esc(link(id))}"></label>${btn("guest", tr("Сілтемені көшіру", "Копировать ссылку", "Copy link"), "primary")}<div class="qr"></div>${btn("owner", tr("Кабинет сілтемесін көшіру", "Копировать ссылку на кабинет", "Copy login link"))}`,
  );
  for (const k of ["id", "guest", "owner"])
    action(k, () => copy(k === "id" ? id : link(id, k === "owner")), d);
  try {
    const { renderLink } = await import("../wifi-qr.js");
    $(".qr", d).innerHTML = qr(renderLink(link(id)), id);
  } catch {
    $(".qr", d).textContent = failed();
  }
}
export function qr(src, id) {
  return `<img src="${src}" alt="QR"><a class="btn wide" href="${src}" download="${esc(id)}.png">${tr("QR жүктеу", "Скачать QR", "Download QR")} · PNG</a>`;
}
async function statistics(id) {
  const d = modal(
    stats(),
    `<div class="row">${[tr("Бүгін", "Сегодня", "Today"), tr("7 күн", "7 дней", "7 days"), tr("30 күн", "30 дней", "30 days")].map((s, i) => btn([1, 7, 30][i], s)).join("")}</div><div class="counts" role="status"></div><small>${tr("Астана уақыты. Әр ашылу мен басу саналады. Бұл бірегей адамдар немесе жіберілген хабарламалар саны емес.", "Время Астаны. Учитываются открытия и нажатия, а не уникальные люди или отправленные сообщения.", "Astana time. Counts views and taps, not unique visitors or sent messages.")}</small>`,
  );
  let controller;
  d.addEventListener("close", () => controller?.abort());
  async function load(days) {
    controller?.abort();
    controller = new AbortController();
    const signal = controller.signal,
      box = $(".counts", d);
    const timer = setTimeout(() => {
      if (!signal.aborted) controller.abort("timeout");
    }, 12000);
    all("[data-act]", $(".inner>.row", d)).forEach((el) =>
      el.setAttribute("aria-pressed", el.dataset.act === String(days)),
    );
    box.textContent = loading();
    try {
      const rows = await db.totals(id, days, signal);
      if (!signal.aborted)
        box.innerHTML = rows
          .map(
            ([k, n]) =>
              `<div class="row"><span>${events()[k]}</span><b>${n.toLocaleString(lang)}</b></div>`,
          )
          .join("");
    } catch {
      if (!signal.aborted || signal.reason === "timeout") {
        box.innerHTML = failed() + btn("retry", retry());
        action("retry", () => load(days), box);
      }
    } finally {
      clearTimeout(timer);
    }
  }
  for (const n of [1, 7, 30]) action(n, () => load(n), d);
  load(7);
}
