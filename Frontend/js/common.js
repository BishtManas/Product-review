/* =========================
   GLOBAL THEME + LANGUAGE
========================= */

/* ---------- LANGUAGE ---------- */

const translations = window.translations || {};
let currentLanguage = "en";

function setLanguage(lang) {
    currentLanguage = lang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.dataset.i18n;
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    localStorage.setItem("language", lang);
}

console.log("about.js loaded");
/* ---------- THEME ---------- */

function applyTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    } else {
        document.body.classList.remove("dark-theme");
    }
}

/* ---------- INIT ---------- */

document.addEventListener("DOMContentLoaded", () => {
    // Apply language
    const savedLang = localStorage.getItem("language") || "en";
    setLanguage(savedLang);

    // Apply theme
    applyTheme();
});
window.currentLanguage = "en";
window.translations = {
   en: {
    aboutTitle: "About Flipzon",
    aboutSubtitle: "Making smart shopping simple, transparent, and affordable.",
    aboutWho: "Who We Are",
    aboutWhoDesc: "Flipzon is a smart price comparison platform designed to help users find the best deals across multiple e-commerce platforms.",
    aboutMission: "Our Mission",
    aboutMissionDesc: "Our mission is to empower shoppers with accurate price comparisons, honest reviews, and data-driven insights.",
    aboutWhy: "Why Flipzon?",
    aboutWhyItem1: "Compare prices across multiple platforms",
    aboutWhyItem2: "Detect fake reviews and misleading ratings",
    aboutWhyItem3: "Track product price history",
    aboutWhyItem4: "Save time and money while shopping",
    aboutTech: "Our Technology",
    aboutTechDesc: "We use modern web technologies and intelligent algorithms to ensure accurate results.",
    aboutFuture: "Our Vision",
    aboutFutureDesc: "We aim to become India’s most trusted shopping assistant.",
    // Footer
    footerDesc: "Your one-stop solution for price comparison and smart shopping",
    quickLinks: "Quick Links",
    aboutUs: "About Us",
    contact: "Contact",
    privacy: "Privacy Policy",
    terms: "Terms of Service",

    connect: "Connect With Us",
    footerBottom: "Save money, shop smarter.",
    /* ---------- NAV ---------- */
    navHome: "Home",
    navShop: "Shop",
    navCompare: "Compare",
    navRating: "Rating",
    navFitting: "Fitting",

    /* ---------- HOME ---------- */
    heroTitle: "Find the Best Deals Across All Platforms",
    heroSubtitle: "Compare prices from Amazon, Flipkart, Myntra & more",

    /* ---------- SHOP ---------- */
    shopTitle: "🛍️ Shop from Multiple Apps",
    shopSubtitle: "Compare price from different platforms and choose from your preferred platform and get the best deal instantly",
    bestPrice: "Best Price:",
    addToCart: "➕ Add to Cart",
    addedToCart: "✅ Added",

    /* ---------- ABOUT ---------- */
    aboutTitle: "About Flipzon",
    aboutSubtitle: "Making smart shopping simple, transparent, and affordable.",

    /* ---------- FOOTER ---------- */
    footerDesc: "Your one-stop solution for price comparison and smart shopping",
    quickLinks: "Quick Links",
    terms: "Terms of Service",
    footerBottom: "Save money, shop smarter."
},
   hi: {
    aboutTitle: "Flipzon के बारे में",
    aboutSubtitle: "स्मार्ट शॉपिंग को आसान, पारदर्शी और किफायती बनाना।",
    aboutWho: "हम कौन हैं",
    aboutWhoDesc: "Flipzon एक स्मार्ट प्राइस तुलना प्लेटफ़ॉर्म है जो उपयोगकर्ताओं को सबसे अच्छे ऑफ़र खोजने में मदद करता है।",
    aboutMission: "हमारा मिशन",
    aboutMissionDesc: "हमारा मिशन सटीक तुलना और भरोसेमंद जानकारी के साथ खरीदारों को सशक्त बनाना है।",
    aboutWhy: "Flipzon क्यों?",
    aboutWhyItem1: "कई प्लेटफ़ॉर्म पर कीमतों की तुलना",
    aboutWhyItem2: "फर्जी रिव्यू की पहचान",
    aboutWhyItem3: "प्राइस हिस्ट्री ट्रैकिंग",
    aboutWhyItem4: "समय और पैसे की बचत",
    aboutTech: "हमारी तकनीक",
    aboutTechDesc: "हम आधुनिक तकनीक और स्मार्ट एल्गोरिदम का उपयोग करते हैं।",
    aboutFuture: "हमारा विज़न",
    aboutFutureDesc: "भारत का सबसे भरोसेमंद शॉपिंग असिस्टेंट बनना।",
    // Footer
    footerDesc: "कीमत तुलना और स्मार्ट शॉपिंग के लिए एक ही प्लेटफ़ॉर्म",
    quickLinks: "क्विक लिंक",
    aboutUs: "हमारे बारे में",
    contact: "संपर्क करें",
    privacy: "प्राइवेसी पॉलिसी",
    terms: "सेवा की शर्तें",

    category: "श्रेणी",
    electronics: "इलेक्ट्रॉनिक्स",
    clothing: "कपड़े",
    beauty: "ब्यूटी प्रोडक्ट्स",
    kids: "बच्चों के लिए",

    connect: "हमसे जुड़ें",
    footerBottom: "&copy; 2025 Flipzon पैसे बचाएं, समझदारी से खरीदारी करें",
    /* ---------- NAV ---------- */
    navHome: "होम",
    navShop: "खरीदारी",
    navCompare: "तुलना",
    navRating: "रेटिंग",
    navFitting: "फिटिंग",

    /* ---------- HOME ---------- */
    heroTitle: "सभी प्लेटफॉर्म पर सबसे अच्छे सौदे खोजें",
    heroSubtitle: "Amazon, Flipkart, Myntra आदि की कीमतों की तुलना करें",

    /* ---------- SHOP ---------- */
    shopTitle: "🛍️ कई ऐप्स से खरीदारी करें",
    shopSubtitle: "विभिन्न प्लेटफार्मों से कीमतों की तुलना करें और अपनी पसंदीदा प्लेटफॉर्म से सबसे अच्छा सौदा तुरंत प्राप्त करें",
    bestPrice: "सर्वश्रेष्ठ कीमत:",
    addToCart: "➕ कार्ट में जोड़ें",
    addedToCart: "✅ जोड़ा गया",

    /* ---------- ABOUT ---------- */
    aboutTitle: "Flipzon के बारे में",
    aboutSubtitle: "स्मार्ट शॉपिंग को आसान और किफायती बनाना।",

    /* ---------- FOOTER ---------- */
    footerDesc: "कीमत तुलना और स्मार्ट शॉपिंग का एक ही प्लेटफॉर्म",
    quickLinks: "क्विक लिंक",
    terms: "सेवा की शर्तें",
    footerBottom: "पैसे बचाएं, समझदारी से खरीदारी करें"

   }
};
