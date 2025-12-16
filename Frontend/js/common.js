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
    shopSubtitle: "Choose your preferred platform and get the best deal instantly",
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
    footerBottom: "Save money, shop smarter.",

    // Terms.html
    termsTitle: "📜 Terms of Service",
    termsUpdated: "Last updated: December 2025",


    termsAcceptance: "1. Acceptance of Terms",
    termsAcceptanceDesc: "By accessing or using Flipzon, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our platform.",


    termsWhatFlipzon: "2. What Flipzon Does",
    termsWhatFlipzonDesc: "Flipzon is a price comparison platform that helps users compare product prices, offers, and reviews across multiple third‑party shopping platforms like Amazon, Flipkart, Myntra, etc. We do not sell products directly.",


    termsUserResponsibilities: "3. User Responsibilities",
    termsUserResponsibilitiesDesc: "Users must provide accurate information, not misuse or harm the platform, and are responsible for decisions made based on price comparisons.",
    termsUserResponsibilitiesList1: "You must provide accurate information when using our services.",
    termsUserResponsibilitiesList2: "You agree not to misuse, hack, or harm the platform.",
    termsUserResponsibilitiesList3: "You are responsible for decisions made based on price comparisons.",


    termsThirdParty: "4. Third‑Party Links",
    termsThirdPartyDesc: "Flipzon contains links to third‑party websites. We are not responsible for the content, pricing accuracy, availability, or policies of these external platforms.",


    termsPricing: "5. Pricing & Accuracy",
    termsPricingDesc: "Prices and offers shown on Flipzon may change at any time. We do our best to keep data updated, but we do not guarantee 100% accuracy.",


    termsReviews: "6. Reviews & Ratings",
    termsReviewsDesc: "Review analysis is automated and intended to assist users. Flipzon does not guarantee that all fake or biased reviews will be detected.",


    termsIP: "7. Intellectual Property",
    termsIPDesc: "All content, logos, UI designs, and code on Flipzon are the property of Flipzon unless otherwise stated. Unauthorized use is prohibited.",


    termsLiability: "8. Limitation of Liability",
    termsLiabilityDesc: "Flipzon will not be liable for any losses, damages, or issues arising from the use of third‑party platforms or incorrect pricing information.",


    termsChanges: "9. Changes to Terms",
    termsChangesDesc: "We may update these Terms of Service at any time. Continued use of Flipzon after updates means you accept the revised terms.",


    termsContact: "10. Contact Us",
    termsContactDesc: "If you have questions about these Terms, feel free to contact us at support@flipzon.com."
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
    shopSubtitle: "अपना पसंदीदा प्लेटफॉर्म चुनें और सबसे अच्छा सौदा पाएं",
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
    footerBottom: "पैसे बचाएं, समझदारी से खरीदारी करें",

    // Terms.html
    termsTitle: "📜 सेवा की शर्तें",
    termsUpdated: "अंतिम अपडेट: दिसंबर 2025",


    termsAcceptance: "1. शर्तों की स्वीकृति",
    termsAcceptanceDesc: "Flipzon का उपयोग करके, आप इन सेवा शर्तों से बंधे होने के लिए सहमत हैं। यदि आप इन शर्तों के किसी भाग से सहमत नहीं हैं, तो कृपया हमारी सेवा का उपयोग न करें।",


    termsWhatFlipzon: "2. Flipzon क्या करता है",
    termsWhatFlipzonDesc: "Flipzon एक मूल्य तुलना प्लेटफ़ॉर्म है जो उपयोगकर्ताओं को Amazon, Flipkart, Myntra आदि जैसी कई थर्ड-पार्टी शॉपिंग प्लेटफ़ॉर्म पर उत्पादों की कीमतों, ऑफ़रों और समीक्षाओं की तुलना करने में मदद करता है। हम सीधे उत्पाद नहीं बेचते।",


    termsUserResponsibilities: "3. उपयोगकर्ता की जिम्मेदारियाँ",
    termsUserResponsibilitiesDesc: "उपयोगकर्ताओं को सही जानकारी प्रदान करनी चाहिए, प्लेटफ़ॉर्म का दुरुपयोग नहीं करना चाहिए और मूल्य तुलना के आधार पर किए गए निर्णयों के लिए जिम्मेदार हैं।",
    termsUserResponsibilitiesList1: "सेवाओं का उपयोग करते समय आपको सटीक जानकारी प्रदान करनी होगी।",
    termsUserResponsibilitiesList2: "आप प्लेटफ़ॉर्म का दुरुपयोग, हैकिंग या नुकसान नहीं करेंगे।",
    termsUserResponsibilitiesList3: "मूल्य तुलना के आधार पर लिए गए निर्णयों के लिए आप जिम्मेदार हैं।",


    termsThirdParty: "4. थर्ड-पार्टी लिंक",
    termsThirdPartyDesc: "Flipzon में थर्ड-पार्टी वेबसाइटों के लिंक शामिल हैं। हम इन बाहरी प्लेटफ़ॉर्म की सामग्री, मूल्य की सटीकता, उपलब्धता या नीतियों के लिए जिम्मेदार नहीं हैं।",


    termsPricing: "5. मूल्य निर्धारण और सटीकता",
    termsPricingDesc: "Flipzon पर दिखाए गए मूल्य और ऑफ़र किसी भी समय बदल सकते हैं। हम डेटा को अपडेट रखने की पूरी कोशिश करते हैं, लेकिन 100% सटीकता की गारंटी नहीं देते।",


    termsReviews: "6. समीक्षाएं और रेटिंग",
    termsReviewsDesc: "समीक्षा विश्लेषण स्वचालित है और उपयोगकर्ताओं की मदद के लिए है। Flipzon यह गारंटी नहीं देता कि सभी नकली या पक्षपाती समीक्षाएं पता लगाई जाएंगी।",


    termsIP: "7. बौद्धिक संपदा",
    termsIPDesc: "Flipzon पर सभी सामग्री, लोगो, UI डिज़ाइन और कोड Flipzon के स्वामित्व में हैं जब तक कि अन्यथा न कहा गया हो। अनधिकृत उपयोग निषिद्ध है।",


    termsLiability: "8. दायित्व की सीमा",
    termsLiabilityDesc: "Flipzon किसी भी हानि, क्षति या मुद्दों के लिए जिम्मेदार नहीं होगा जो थर्ड-पार्टी प्लेटफ़ॉर्म के उपयोग या गलत मूल्य जानकारी से उत्पन्न होते हैं।",


    termsChanges: "9. शर्तों में बदलाव",
    termsChangesDesc: "हम इन सेवा शर्तों को कभी भी अपडेट कर सकते हैं। अपडेट के बाद Flipzon का निरंतर उपयोग करने का मतलब है कि आप संशोधित शर्तों को स्वीकार करते हैं।",


    termsContact: "10. हमसे संपर्क करें",
    termsContactDesc: "यदि आपके पास इन शर्तों के बारे में प्रश्न हैं, तो कृपया support@flipzon.com पर संपर्क करें।"

   }
};
