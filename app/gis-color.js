export const defaultGisColor = "#26b34b";
export const gisColor = (v) =>
  typeof v === "string" && /^#[a-f0-9]{6}$/i.test(v)
    ? v.toLowerCase()
    : defaultGisColor;
export function colorGis(button, value) {
  if (!button) return;
  const color = gisColor(value);
  const [r, g, b] = color
    .slice(1)
    .match(/../g)
    .map((pair) => {
      const channel = parseInt(pair, 16) / 255;
      return channel <= 0.04045
        ? channel / 12.92
        : ((channel + 0.055) / 1.055) ** 2.4;
    });
  button.style.backgroundColor = color;
  button.style.color =
    0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#06140a" : "#fff";
}
