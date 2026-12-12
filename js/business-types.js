export const BUSINESS_TYPES = {
    restaurant: { label: "Мейрамхана / Кафе", accent: "#D4AF37" },
    detailing: { label: "Автожуу / Детейлинг", accent: "#2563EB" },
    hotel: { label: "Қонақүй", accent: "#8B5A3C" },
    beauty: { label: "Сұлулық салоны / Барбершоп", accent: "#A43B71" },
    retail: { label: "Дүкен", accent: "#227553" },
    fitness: { label: "Фитнес / Спорт орталығы", accent: "#235FAC" },
    clinic: { label: "Клиника / Стоматология", accent: "#137977" },
    universal: { label: "Әмбебап / Басқа сала", accent: "#52637E" }
};

export function fillBusinessTypes(select) {
    select.replaceChildren(...Object.entries(BUSINESS_TYPES).map(([value, type]) =>
        new Option(type.label, value)
    ));
}
