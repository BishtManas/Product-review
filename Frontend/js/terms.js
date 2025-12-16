// =========================
// Scroll Animation for Terms Page
// =========================

document.addEventListener('DOMContentLoaded', () => {
  const termsSections = document.querySelectorAll('.terms-box h2, .terms-box p, .terms-box ul');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  termsSections.forEach(section => {
    section.classList.add('fade-hidden'); // initial hidden state
    observer.observe(section);
  });
});

/* ---------- THEME ---------- */
// js/theme.js
(function() {
  const body = document.body;
  const savedTheme = localStorage.getItem("theme") || "light";

  // Apply saved theme
  if (savedTheme === "dark") {
    body.classList.add("dark-mode");
  } else {
    body.classList.remove("dark-mode");
  }

  // Optional: toggle function
  window.toggleTheme = function() {
    body.classList.toggle("dark-mode");
    const current = body.classList.contains("dark-mode") ? "dark" : "light";
    localStorage.setItem("theme", current);
  }
})();

/* ---------- LANGUAGE ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('lang') || 'en'; // default to English
  setLanguage(savedLang); // apply the language
});

function setLanguage(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}

// js/terms-translations.js
const translations = {
  en: {
    termsTitle: "📜 Terms of Service",
    termsUpdated: "Last updated: December 2025",
    termsAcceptance: "1. Acceptance of Terms",
    termsAcceptanceDesc: "By accessing or using Flipzon, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our platform.",
    termsWhatFlipzon: "2. What Flipzon Does",
    termsWhatFlipzonDesc: "Flipzon is a price comparison platform that helps users compare product prices, offers, and reviews across multiple third‑party shopping platforms like Amazon, Flipkart, Myntra, etc. We do not sell products directly.",
    termsUserResponsibilities: "3. User Responsibilities",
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
    termsTitle: "📜 सेवा की शर्तें",
    termsUpdated: "अंतिम अपडेट: दिसंबर 2025",
    termsAcceptance: "1. शर्तों की स्वीकृति",
    termsAcceptanceDesc: "Flipzon का उपयोग करके, आप इन सेवा शर्तों से बंधे होने के लिए सहमत हैं। यदि आप इन शर्तों के किसी भाग से सहमत नहीं हैं, तो कृपया हमारी सेवा का उपयोग न करें।",
    termsWhatFlipzon: "2. Flipzon क्या करता है",
    termsWhatFlipzonDesc: "Flipzon एक मूल्य तुलना प्लेटफ़ॉर्म है जो उपयोगकर्ताओं को Amazon, Flipkart, Myntra आदि जैसी कई थर्ड-पार्टी शॉपिंग प्लेटफ़ॉर्म पर उत्पादों की कीमतों, ऑफ़रों और समीक्षाओं की तुलना करने में मदद करता है। हम सीधे उत्पाद नहीं बेचते।",
    termsUserResponsibilities: "3. उपयोगकर्ता की जिम्मेदारियाँ",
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
