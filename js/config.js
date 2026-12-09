export const FIREBASE_CONFIG = {
    apiKey: "AIzaSyDXUE7e8mYd9lr0aqq-RAzBalNQNQAEPLc",
    authDomain: "smart-nfc-astana.firebaseapp.com",
    projectId: "smart-nfc-astana",
    storageBucket: "smart-nfc-astana.firebasestorage.app",
    messagingSenderId: "637001751172",
    appId: "1:637001751172:web:aa655ef80541bf763a00d1",
    measurementId: "G-10BNRL6WMZ"
};

export const STORAGE_KEYS = {
    ACTIVE: "nfc_universal_active_v3",
    CLIENTS: "nfc_universal_clients_v3",
    PIN: "nfc_admin_pin_v3"
};

export const DEFAULT_PIN = "202600";

export const TEMPLATES = {
    restaurant: {
        type: "restaurant",
        theme: "dark",
        accent: "#D4AF37",
        logo: "",
        name: "QAZAQ COFFEE & KITCHEN",
        subtitle: "Кофехана & Мейрамхана • Астана",
        gisUrl: "https://2gis.kz/astana",
        whatsapp: "77001234567",
        bonusText: "2GIS-те 5 жұлдыз қойып, экранды көрсетіңіз — тегін кофе немесе 10% жеңілдік алыңыз!",
        menuUrl: "",
        wifiName: "QAZAQ_Guest",
        wifiPass: "qazaq2026",
        instagramUrl: "https://www.instagram.com/"
    },
    detailing: {
        type: "detailing",
        theme: "dark",
        accent: "#2563EB",
        logo: "",
        name: "APEX DETAILING & CAR WASH",
        subtitle: "Автомойка & Детейлинг • Астана",
        gisUrl: "https://2gis.kz/astana",
        whatsapp: "77001234567",
        bonusText: "2GIS-те 5 жұлдыз қойып, экранды әкімшіге көрсетіңіз — келесі жууға 15% жеңілдік сыйлыққа!",
        menuUrl: "",
        wifiName: "APEX_Client_5G",
        wifiPass: "detailing2026",
        instagramUrl: "https://www.instagram.com/"
    }
};

export const DEFAULT_CONFIG = { ...TEMPLATES.restaurant };

export const REVIEW_TEMPLATES = {
    restaurant: [
        "Тағамдары өте дәмді, қызмет көрсету деңгейі жоғары! Міндетті түрде тағы келеміз ⭐",
        "Өте жайлы атмосфера, кофесі мен десерттері керемет. Барлығына ұсынамын!",
        "Очень вкусная кухня и вежливый персонал! Быстрая подача, обязательно вернемся 👍"
    ],
    detailing: [
        "Көлікті өте мұқият әрі таза жуып берді! Күту залы жайлы, қызметкерлері сыпайы ⭐",
        "Химчистка мен полировка сапасы жоғары деңгейде, көлік жаңа күйіне келді. Рақмет!",
        "Отличная автомойка и детейлинг! Моют аккуратно, без разводов, рекомендую 👍"
    ]
};

export const SAMPLE_MENUS = {
    restaurant: [
        { name: "Капучино / Латте (300 мл)", desc: "Жаңа қуырылған дәндерден дайындалған кофе", price: "1 390 ₸" },
        { name: "Авторлық Тары-Раф", desc: "Қуырылған тары және кілегей дәмімен", price: "1 650 ₸" },
        { name: "Фирмалық Бургер", desc: "Мәрмәр сиыр еті, чеддер ірімшігі, картоп фри", price: "3 490 ₸" },
        { name: "Сан-Себастьян чизкейкі", desc: "Ыстық бельгиялық шоколадпен", price: "2 190 ₸" }
    ],
    detailing: [
        { name: "2-фазалы Комплекс (Седан)", desc: "Кузов, салон, кілемшелер, әйнектер", price: "4 500 ₸" },
        { name: "2-фазалы Комплекс (Кроссовер)", desc: "Толық кузов және салон тазалау", price: "5 500 ₸" },
        { name: "Толық салон химчисткасы", desc: "Орындықтар, төбе, еден және багажник", price: "35 000 ₸" },
        { name: "Кузов полировкасы + Керамика", desc: "Сызаттарды кетіру және қорғаныш қабат", price: "85 000 ₸" }
    ]
};