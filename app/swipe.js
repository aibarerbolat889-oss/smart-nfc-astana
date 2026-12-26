// Three actions per viewport. Vertical scrolling and pinch zoom stay native.
export function swipeContacts(row) {
  if (!row) return;
  row.classList.add("action-strip");
  const visible = [...row.children].filter(
    (el) => !el.classList.contains("hidden"),
  );
  const steps = visible.length - 3;
  if (steps <= 0) return;
  const wrap = document.createElement("div");
  wrap.className = "swipe-wrap";
  row.before(wrap);
  wrap.append(row);
  const dots = document.createElement("div");
  dots.className = "swipe-pages";
  wrap.append(dots);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const limit = () => row.scrollWidth - row.clientWidth;
  const move = (page) =>
    row.scrollTo({
      left: (limit() * page) / steps,
      behavior: motion.matches ? "instant" : "smooth",
    });
  const current = () =>
    Math.round((row.scrollLeft / Math.max(1, limit())) * steps);
  const mark = () =>
    [...dots.children].forEach((dot, i) =>
      dot.setAttribute("aria-current", String(current() === i)),
    );
  for (let i = 0; i <= steps; i++) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", i + 1 + " / " + (steps + 1));
    dot.onclick = () => move(i);
    // A tap that stops a fling can send pointerup without a synthetic click.
    dot.onpointerup = (event) => {
      if (event.pointerType === "touch") move(i);
    };
    dots.append(dot);
  }
  mark();
  row.addEventListener("scroll", mark, { passive: true });
  row.addEventListener("keydown", (e) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    const next = visible[visible.indexOf(e.target.closest("a,button")) + delta];
    if (next) {
      e.preventDefault();
      next.focus({ preventScroll: true });
      next.scrollIntoView({ inline: "nearest", block: "nearest" });
    }
  });
  let start,
    dragged = false;
  row.ondragstart = (e) => e.preventDefault();
  row.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    dragged = false;
    row.scrollTo({ left: row.scrollLeft, behavior: "instant" });
    start = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      scroll: row.scrollLeft,
      page: current(),
      max: limit(),
    };
  };
  row.onpointermove = (e) => {
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x,
      dy = e.clientY - start.y;
    if (!dragged) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 7) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        start = null;
        return;
      }
      dragged = true;
      row.setPointerCapture(e.pointerId);
      row.classList.add("pulling");
    }
    const raw = start.scroll - dx,
      clamped = Math.max(0, Math.min(raw, start.max));
    row.scrollLeft = clamped;
    const over = clamped - raw;
    const elastic = motion.matches
      ? 0
      : Math.sign(over) * 34 * (1 - Math.exp(-Math.abs(over) / 92));
    row.style.transform = `translate3d(${elastic}px,0,0)`;
  };
  const finish = (e) => {
    // A touch transfers implicit capture from the icon to its parent strip.
    if (e.type === "lostpointercapture" && e.target !== row) return;
    if (!start || start.id !== e.pointerId) return;
    if (dragged) {
      const dx = start.x - e.clientX;
      row.classList.remove("pulling");
      row.style.removeProperty("transform");
      const jump =
        e.type === "pointerup" && Math.abs(dx) > 26 ? Math.sign(dx) : 0;
      const target =
        jump > 0
          ? Math.max(current(), start.page + 1)
          : jump < 0
            ? Math.min(current(), start.page - 1)
            : current();
      move(Math.min(steps, Math.max(0, target)));
    }
    start = null;
  };
  row.onpointerup = row.onpointercancel = row.onlostpointercapture = finish;
  row.addEventListener(
    "click",
    (e) => {
      if (dragged && e.detail) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true,
  );
}
export function saveContact(name, number) {
  const clean = (s) =>
    String(s || "")
      .replace(/\\/g, "\\\\")
      .replace(/\r?\n/g, "\\n")
      .replace(/[;,]/g, "\\$&");
  const text = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "FN:" + clean(name),
    "N:" + clean(name) + ";;;;",
    "TEL;TYPE=WORK:+" + number,
    "URL:" + clean(location.href),
    "END:VCARD",
    "",
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/vcard" }));
  a.download = "contact.vcf";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
export function classicContacts(data, blocked) {
  const row = document.querySelector(".socials");
  const digits = (v) => String(v || "").replace(/\D/g, "");
  const phone = data.blocks?.showPhone !== false && digits(data.phone);
  const wa = data.blocks?.showWhatsapp !== false && digits(data.whatsapp);
  const valid = (n) => /^[1-9]\d{7,14}$/.test(n);
  if (!valid(phone) && !valid(wa)) return;
  const add = (key, path) => {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.act = key;
    b.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg><span></span>`;
    row.append(b);
    return b;
  };
  const save = add(
    "contact",
    "M4 3h16v18H4zM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 17q4-6 8 0",
  );
  save.onclick = () => {
    if (!blocked) saveContact(data.name, valid(phone) ? phone : wa);
  };
  let call;
  if (valid(phone)) {
    call = add("call", "M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4Q5 23 3 4Z");
    call.id = "action-call-btn";
    call.onclick = () => {
      if (!blocked) location.assign("tel:+" + phone);
    };
  }
  const translate = () => {
    const ru = document.documentElement.lang === "ru";
    save.lastElementChild.textContent = ru
      ? "Сохранить контакт"
      : "Контакт сақтау";
    if (call)
      call.lastElementChild.textContent = ru ? "Позвонить" : "Қоңырау шалу";
  };
  translate();
  document
    .querySelectorAll(".language-switch button")
    .forEach((btn) => btn.addEventListener("click", translate));
  row.classList.remove("hidden");
  swipeContacts(row);
}
