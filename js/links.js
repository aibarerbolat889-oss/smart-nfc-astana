export function webUrl(value) {
    try {
        const url = new URL(value);
        return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password
            ? url.href : "";
    } catch {
        return "";
    }
}

export function tiktokLink(value) {
    const clean = webUrl(value);
    if (!clean) return "";
    const url = new URL(clean);
    return url.protocol === "https:" && /(^|\.)tiktok\.com$/.test(url.hostname) ? clean : "";
}

export function whatsappNumber(value) {
    const digits = (value || "").replace(/\D/g, "");
    return /^[1-9]\d{7,14}$/.test(digits) ? digits : "";
}

export function get2GisReviewLinks(value, userAgent = "") {
    const clean = webUrl(value);
    if (!clean) return {};
    const url = new URL(clean);
    if (!/(^|\.)2gis\.(kz|ru|com|ae|kg|uz|by)$/.test(url.hostname)) return {};

    // Mobile shares use /geo/ for organizations as well as other map objects.
    // Normalize organization IDs and discard search terms and map coordinates.
    const city = url.pathname.split("/")[1];
    const firm = url.pathname.match(/\/firm\/(\d+)(?:\/|$)/)
        || url.pathname.match(/\/geo\/(700\d+)(?:\/|$)/);
    if (!firm || !/^[a-z0-9-]+$/i.test(city)) return { preferredUrl: clean };

    const reviewPath = `/${city}/firm/${firm[1]}/tab/reviews/addreview`;
    const webReviewUrl = `https://${url.hostname}${reviewPath}`;
    const preferredUrl = /Android/i.test(userAgent)
        ? `intent://${url.hostname}${reviewPath}#Intent;scheme=https;package=ru.dublgis.dgismobile;S.browser_fallback_url=${encodeURIComponent(webReviewUrl)};end`
        : webReviewUrl;
    return { preferredUrl, webReviewUrl };
}
