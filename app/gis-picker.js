import { tr } from "./core.js";
import { gisColor, colorGis, defaultGisColor } from "./gis-color.js";

export function picker(value) {
  const title = tr(
    "2GIS батырмасының түсі",
    "Цвет кнопки 2ГИС",
    "2GIS button color",
  );
  const options = [
    [defaultGisColor, tr("Жасыл", "Зелёный", "Green")],
    ["#125747", tr("Қою жасыл", "Тёмно-зелёный", "Dark green")],
    ["#25468c", tr("Көк", "Синий", "Blue")],
    ["#7547a3", tr("Күлгін", "Фиолетовый", "Purple")],
    ["#5a3b25", tr("Қоңыр", "Коричневый", "Brown")],
  ];
  return `<div class="gis-picker"><strong>${title}</strong>
    <div class="gis-palette" role="group" aria-label="${title}">${options.map(([color, label]) => `<button type="button" data-swatch="${color}" aria-label="${label}" title="${label}"></button>`).join("")}</div>
    <label class="gis-custom">${tr("Басқа түс таңдау", "Выбрать другой цвет", "Custom color")}<input type="color" data-field="gisColor" value="${gisColor(value)}"></label>
    <div class="gis-sample">${tr("2GIS-те пікір қалдыру", "Оставить отзыв в 2ГИС", "Review on 2GIS")}</div>
    <button type="button" data-act="gisGreen">${tr("Жасыл түске қайтару", "Вернуть зелёный цвет", "Restore green")}</button></div>`;
}

export function bindPicker(root) {
  const input = root.querySelector("input");
  const buttons = [...root.querySelectorAll("[data-swatch]")];
  const choose = (color) => {
    input.value = color;
    input.dispatchEvent(new Event("input", { bubbles: true }));
  };
  for (const btn of buttons) {
    colorGis(btn, btn.dataset.swatch);
    btn.onclick = () => choose(btn.dataset.swatch);
  }
  root.querySelector("[data-act=gisGreen]").onclick = () =>
    choose(defaultGisColor);
  function refresh() {
    colorGis(root.querySelector(".gis-sample"), input.value);
    for (const btn of buttons)
      btn.setAttribute(
        "aria-pressed",
        String(btn.dataset.swatch === input.value),
      );
  }
  input.addEventListener("input", refresh);
  refresh();
}
