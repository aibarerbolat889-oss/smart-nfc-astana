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
