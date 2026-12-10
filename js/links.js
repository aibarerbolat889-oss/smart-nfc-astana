export function webUrl(value) {
    try {
        const url = new URL(value);
        return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password
            ? url.href : "";
    } catch {
        return "";
    }
}

export function whatsappNumber(value) {
    const digits = (value || "").replace(/\D/g, "");
    return /^[1-9]\d{7,14}$/.test(digits) ? digits : "";
}
