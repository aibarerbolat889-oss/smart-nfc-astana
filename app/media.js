import { api, validId, str } from "./core.js";
import { webUrl } from "../js/links.js";
export const pageId = (v) => /^menu-[a-f0-9]{32}$/.test(v);
export const imageUrl = (v) =>
  /^data:image\/(jpeg|webp|png|gif);base64,/i.test(str(v)) ? v : webUrl(v);
const cache = new Map();
export async function resolveImage(id, v) {
  if (!pageId(v)) return imageUrl(v);
  if (!validId(id)) return "";
  const url = api + "/businesses/" + id + "/menuPages/" + v;
  if (!cache.has(url)) {
    if (cache.size >= 8) cache.delete(cache.keys().next().value);
    cache.set(
      url,
      fetch(url, {
        credentials: "omit",
        cache: "no-store",
        signal: AbortSignal.timeout(12000),
      })
        .then(async (r) => {
          if (!r.ok) throw Error();
          const img = imageUrl((await r.json()).fields?.image?.stringValue);
          if (!img) throw Error();
          return img;
        })
        .catch((e) => {
          cache.delete(url);
          throw e;
        }),
    );
  }
  return cache.get(url);
}
export async function compress(file, kind) {
  if (file.size > 20971520 || !/^image\/(png|jpeg|webp)$/i.test(file.type))
    throw Error("image");
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    if (!img.width || !img.height || img.width * img.height > 52000000)
      throw Error("image");
    const [edge, max] = {
      logo: [320, 60000],
      cover: [1280, 82000],
      menu: [3000, 820000],
    }[kind];
    const cv = document.createElement("canvas");
    for (const factor of [1, 0.75, 0.5, 0.32]) {
      const scale = Math.min(
        1,
        (edge * factor) / Math.max(img.width, img.height),
      );
      cv.width = Math.max(1, Math.round(img.width * scale));
      cv.height = Math.max(1, Math.round(img.height * scale));
      const ctx = cv.getContext("2d");
      ctx.drawImage(img, 0, 0, cv.width, cv.height);
      for (const quality of [0.9, 0.76, 0.58]) {
        let output = cv.toDataURL("image/webp", quality);
        if (!output.startsWith("data:image/webp;"))
          output = cv.toDataURL("image/jpeg", quality);
        if (output.length <= max) return output;
      }
    }
    throw Error("image");
  } finally {
    URL.revokeObjectURL(url);
  }
}
