// Store an exclusive expiry instant at midnight in Astana (UTC+5).
export function nextExpiry(previous, now = Date.now()) {
    const offset = 5 * 3600000;
    const local = new Date(Math.max(previous || 0, now) + offset);
    const day = local.getUTCDate();
    local.setUTCDate(1);
    local.setUTCMonth(local.getUTCMonth() + 1);
    const last = new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth() + 1, 0)).getUTCDate();
    local.setUTCDate(Math.min(day, last));
    local.setUTCHours(0, 0, 0, 0);
    return local.getTime() - offset;
}

export function expiryLabel(ms) {
    return new Intl.DateTimeFormat("kk-KZ", { timeZone: "Asia/Almaty", dateStyle: "medium" }).format(ms - 1);
}

export function planLabel(plan, now = Date.now()) {
    if (plan?.paused) return "Өңдеу тоқтатылған";
    const end = plan?.expiresAt?.toMillis();
    if (!end) return "Сынақ кезеңі";
    if (now >= end + 7 * 86400000) return "Мерзімі аяқталды · өңдеу жабық";
    if (now >= end) return "7 күндік жеңілдік кезеңі";
    return "Төленген мерзім: " + expiryLabel(end);
}
