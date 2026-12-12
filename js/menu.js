export const MENU_CATALOG_BYTES = 60000;

export function menuCatalog(value) {
    if (typeof value !== "string" || !value || value.length > MENU_CATALOG_BYTES) return [];
    try {
        const catalog = JSON.parse(value);
        if (!Array.isArray(catalog)) return [];
        return catalog.flatMap(category => {
            if (typeof category?.name !== "string" || !category.name.trim() || !Array.isArray(category.items)) return [];
            const items = category.items.filter(item => typeof item?.name === "string" && item.name.trim()
                && Number.isSafeInteger(item.price) && item.price >= 0 && item.price <= 999999999);
            return items.length ? [{ name: category.name, items }] : [];
        });
    } catch {
        return [];
    }
}

export function renderMenuCatalog(container, catalog) {
    container.replaceChildren();
    for (const category of catalog) {
        const section = document.createElement("details");
        section.name = "guest-menu-category";
        const heading = document.createElement("summary");
        heading.className = "menu-category-summary";
        heading.textContent = category.name;
        const dishes = document.createElement("ul");
        for (const dish of category.items) {
            const row = document.createElement("li");
            const name = document.createElement("span");
            const price = document.createElement("span");
            name.textContent = dish.name;
            const amount = String(dish.price).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
            price.textContent = `${amount} ₸`;
            row.append(name, price);
            dishes.append(row);
        }
        section.append(heading, dishes);
        container.append(section);
    }
    container.classList.toggle("hidden", !catalog.length);
}

export const MENU_IMAGE_LIMIT = 5;
const MAX_IMAGE_LENGTH = 120000;
const MENU_IMAGE_PATTERN = /^data:image\/jpeg;base64,[a-z0-9+/]+=*$/i;

export function menuImages(value) {
    return Array.isArray(value) ? value.slice(0, MENU_IMAGE_LIMIT).filter((image) =>
        typeof image === "string" && image.length <= MAX_IMAGE_LENGTH && MENU_IMAGE_PATTERN.test(image)
    ) : [];
}

export async function compressMenuImage(file) {
    if (file.size > 20 * 1024 * 1024 || !file.type.startsWith("image/")) {
        throw new Error("unsupported-image");
    }

    const url = URL.createObjectURL(file);
    try {
        const image = new Image();
        image.src = url;
        await image.decode();
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        for (const maximum of [1600, 1300, 1000, 750]) {
            const scale = Math.min(1, maximum / Math.max(image.width, image.height));
            canvas.width = Math.max(1, Math.round(image.width * scale));
            canvas.height = Math.max(1, Math.round(image.height * scale));
            context.fillStyle = "#fff";
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.drawImage(image, 0, 0, canvas.width, canvas.height);
            for (const quality of [0.85, 0.7, 0.55, 0.4]) {
                const encoded = canvas.toDataURL("image/jpeg", quality);
                if (encoded.length <= MAX_IMAGE_LENGTH && MENU_IMAGE_PATTERN.test(encoded)) return encoded;
            }
        }
        throw new Error("compressed-image-too-large");
    } finally {
        URL.revokeObjectURL(url);
    }
}
