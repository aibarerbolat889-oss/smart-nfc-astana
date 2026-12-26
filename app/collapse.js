// Measure once per layout change. Scroll frames never read item geometry.
export function collapse(
  header,
  sheet,
  { logo, controls, lines, overlap = 26, breakpoint = 939 },
) {
  const mobile = matchMedia(`(max-width: ${breakpoint}px)`);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const pin = document.createElement("div");
  const container = header.parentElement;
  let frame = 0,
    geometry,
    active = false;
  const clamp = (t) => Math.max(0, Math.min(1, t));
  const pos = (el, x, y, scale = 1) => {
    el.style.transform = `translate3d(${x}px,${y}px,0) scale(${scale})`;
  };
  const items = [logo, ...lines];
  const theme = controls.querySelector(
    '#public-theme-toggle-btn,[data-act="theme"]',
  );
  const fading = [...controls.children].filter((el) => el !== theme);
  function paint() {
    frame = 0;
    if (!active || !geometry) return;
    const { inset, compact, expanded, delta, rows, mark, scale, top } =
      geometry;
    const p = clamp((scrollY - top) / 120);
    const opacity = clamp(1 - p * 2.4);
    for (const el of fading) {
      el.style.opacity = opacity;
      el.style.pointerEvents = opacity === 0 ? "none" : "";
      if (el.inert !== (opacity === 0)) el.inert = opacity === 0;
      pos(el, 0, -16 * p);
    }
    if (theme) pos(theme, 0, geometry.themeOffset * p);
    // Lead with the logo, so the two bounding boxes never cross.
    const textProgress = p * (0.52 + 0.48 * p);
    const left = 1 - (1 - p) ** 4;
    const z = 1 + (44 / mark.w - 1) * (1 - (1 - p) ** 3);
    const dx = (18 - mark.x) * left;
    const desired =
      (inset + (compact - inset - 44) / 2 - mark.y) *
      (compact > 100 ? textProgress : p);
    // Keep the mark above wrapped lines until the space beside them opens up.
    const nearest = Math.min(...rows.map((r) => r.x + (74 - r.x) * left));
    const gap = nearest - (mark.x + dx + mark.w * z);
    const t = clamp(gap / 12),
      release = t * t * (3 - 2 * t);
    const ceiling = rows.length
      ? rows[0].y +
        (rows[0].to - rows[0].y) * textProgress -
        mark.h * z -
        mark.y -
        6
      : desired;
    const dy = desired - Math.max(0, desired - ceiling) * (1 - release);
    pos(logo, dx, Math.max(inset + 4 - mark.y, dy), z);

    for (const r of rows) {
      pos(
        r.el,
        (74 - r.x) * left,
        (r.to - r.y) * textProgress,
        1 + (scale - 1) * left,
      );
    }
    const edge =
      expanded - overlap - (expanded - overlap - compact) * textProgress;
    header.style.clipPath = `inset(0 0 ${Math.max(0, expanded - edge)}px 0)`;
    // The sheet moves with the lower edge, then continues at normal scroll speed.
    pos(sheet, 0, delta * (1 - textProgress) + 120 * (p - textProgress));
    sheet.style.setProperty("--lip", overlap * (1 - p) + "px");
  }
  function queue() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function reset() {
    active = false;
    cancelAnimationFrame(frame);
    frame = 0;
    if (pin.isConnected) {
      pin.before(header);
      pin.remove();
    }
    header.classList.remove("fold-head");
    sheet.classList.remove("fold-sheet");
    container.classList.remove("fold-root");
    for (const el of [...items, ...controls.children, sheet])
      el.style.removeProperty("transform");
    for (const key of ["--lip", "--head-height", "--head-bg"])
      sheet.style.removeProperty(key);
    header.style.removeProperty("clip-path");
    for (const el of fading) {
      el.style.removeProperty("opacity");
      el.style.removeProperty("pointer-events");
      el.inert = false;
    }
  }
  function measure() {
    if (!mobile.matches || reduced.matches) {
      reset();
      return;
    }
    if (!active) {
      active = true;
      pin.className = "fold-pin";
      header.before(pin);
      pin.append(header);
      header.classList.add("fold-head");
      sheet.classList.add("fold-sheet");
      container.classList.add("fold-root");
    }
    for (const item of items) item.style.transform = "none";
    const rect = header.getBoundingClientRect();
    const box = (el) => {
      const r = el.getBoundingClientRect();
      return { el, x: r.x - rect.x, y: r.y - rect.y, w: r.width, h: r.height };
    };
    const rows = lines.map(box).filter((r) => r.h && r.w),
      mark = box(logo);
    if (!mark.w || !rect.width) return;
    const inset = parseFloat(getComputedStyle(pin).paddingTop) || 0;
    if (theme) theme.style.transform = "none";
    const toggle = theme ? box(theme) : null;
    const width = (toggle ? toggle.x - 12 : rect.width - 16) - 74;
    const scale = Math.min(0.76, width / Math.max(1, ...rows.map((r) => r.w)));
    const height =
      rows.reduce((h, r) => h + r.h * scale, 0) +
      Math.max(0, rows.length - 1) * 3;
    const compact = inset + Math.max(72, Math.ceil(height) + 20);
    let y = inset + (compact - inset - height) / 2;
    for (const r of rows) {
      r.to = y;
      y += r.h * scale + 3;
    }
    const expanded = rect.height;
    const delta = expanded - overlap - compact - 120;
    pin.style.height = compact + "px";
    sheet.style.setProperty("--head-height", expanded + "px");
    sheet.style.setProperty("--head-bg", getComputedStyle(header).background);
    geometry = {
      themeOffset: toggle
        ? inset + (compact - inset - toggle.h) / 2 - toggle.y
        : 0,
      compact,
      expanded,
      inset,
      delta,
      mark,
      scale,
      rows,
      top: Math.max(0, container.getBoundingClientRect().top + scrollY),
    };
    cancelAnimationFrame(frame);
    paint();
  }
  const observer = new ResizeObserver(measure);
  for (const el of [header, ...items]) observer.observe(el);
  mobile.addEventListener("change", measure);
  reduced.addEventListener("change", measure);
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", measure, { passive: true });
  measure();
  return () => {
    observer.disconnect();
    mobile.removeEventListener("change", measure);
    reduced.removeEventListener("change", measure);
    removeEventListener("resize", measure);
    removeEventListener("scroll", queue);
    reset();
  };
}
export function classicHeader() {
  const q = (s) => document.querySelector(s),
    header = q(".header-backdrop");
  if (header && !q(".profile-unavailable"))
    return collapse(header, q(".curved-sheet"), {
      logo: q("#ui-logo-img").parentElement,
      controls: q(".header-controls"),
      lines: ["#ui-name", "#ui-name-sub", "#ui-subtitle"].map(q),
    });
}
