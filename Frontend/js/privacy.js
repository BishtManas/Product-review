/**
 * Privacy Policy Page Functionality
 */
console.log("privacy.js loaded");

// Check DOM content loaded
window.addEventListener('DOMContentLoaded', () => {
    setupThemeToggle();
    setupLanguageSwitcher();

    const savedLang = localStorage.getItem('language') || 'en';
    setLanguage(savedLang);
});

/**
 * Language Translation
 */
let currentLanguage = "en";

const translations = {
  en: {
    privacyTitle: "Privacy Policy",
    privacySubtitle: "Your privacy matters to us. Learn how Flipzon collects, uses, and protects your information.",
    privacyIntro: "1. Introduction",
    privacyIntroDesc: "This Privacy Policy explains how Flipzon collects, uses, and safeguards your personal information when you visit our website and use our services.",
    privacyInfo: "2. Information We Collect",
    personalInfo: "Personal Information: Name, email address, phone number, billing/shipping address.",
    accountInfo: "Account Information: Login credentials and user preferences.",
    paymentInfo: "Payment Information: Payment details processed via secure gateways.",
    technicalData: "Technical Data: IP address, browser type, device information.",
    usageData: "Usage Data: Pages visited, search queries, and click behavior.",
    cookiesTracking: "Cookies & Tracking: Information collected via cookies, analytics tools, and similar technologies.",
    privacyUse: "3. How We Use Your Information",
    privacyUseDesc: "We use your information to provide and improve services, communicate updates, analyze usage, and comply with legal obligations.",
    privacyUseItem1: "Provide and improve our services, including price comparisons.",
    privacyUseItem2: "Send updates, offers, and promotional content.",
    privacyUseItem3: "Analyze usage patterns to enhance user experience.",
    privacyUseItem4: "Comply with legal obligations and prevent fraud.",
    privacyShare: "4. Information Sharing",
    privacyShareDesc: "We do not sell your personal information. Data may be shared with third-party service providers, legal authorities, or business partners in case of mergers.",
    privacyShareItem1: "Third-party service providers (payment gateways, analytics tools).",
    privacyShareItem2: "Legal authorities if required by law.",
    privacyShareItem3: "Business partners in case of mergers or acquisitions.",
    privacySecurity: "5. Data Security",
    privacySecurityDesc: "We implement reasonable measures to protect your data, but no system is 100% secure.",
    privacyCookies: "6. Cookies & Tracking",
    privacyCookiesDesc: "Cookies help us improve experience and analyze traffic. You can disable cookies in browser settings.",
    privacyRights: "7. Your Rights",
    privacyRightsDesc: "You can access, correct, or delete your data, and opt-out of marketing. Contact us at support@flipzon.com.",
    privacyThirdParty: "8. Third-Party Links",
    privacyRightsItem1: "Access, correct, or delete your personal data.",
    privacyRightsItem2: "Opt-out of marketing communications.",
    privacyRightsItem3: "Request information on how your data is used.",
    privacyThirdPartyDesc: "We are not responsible for privacy practices of linked third-party websites.",
    privacyChildren: "9. Children’s Privacy",
    privacyChildrenDesc: "Flipzon is not intended for children under 13. We do not knowingly collect their information.",
    privacyChanges: "10. Changes to This Policy",
    privacyChangesDesc: "We may update this Privacy Policy. Updates will be posted here with the latest revision date.",
    privacyContact: "11. Contact Us",
    privacyContactDesc: "For questions about this policy, contact us at support@flipzon.com.",
    footerDesc: "Your one-stop solution for price comparison and smart shopping",
    quickLinks: "Quick Links",
    aboutUs: "About Us",
    contact: "Contact",
    privacy: "Privacy Policy",
    terms: "Terms of Service",

    connect: "Connect With Us",
    footerBottom: "Save money, shop smarter."
  },
  hi: {
    privacyTitle: "गोपनीयता नीति",
    privacySubtitle: "आपकी गोपनीयता हमारे लिए महत्वपूर्ण है। जानें कि Flipzon आपकी जानकारी कैसे इकट्ठा, उपयोग और सुरक्षित करता है।",
    privacyIntro: "1. परिचय",
    privacyIntroDesc: "यह गोपनीयता नीति बताती है कि Flipzon आपकी व्यक्तिगत जानकारी कैसे एकत्र करता है, उपयोग करता है और सुरक्षित रखता है जब आप हमारी वेबसाइट और सेवाओं का उपयोग करते हैं।",
    privacyInfo: "2. हम कौन सी जानकारी एकत्र करते हैं",
    personalInfo: "व्यक्तिगत जानकारी: नाम, ईमेल, फोन नंबर, बिलिंग/शिपिंग पता।",
    accountInfo: "खाता जानकारी: लॉगिन विवरण और उपयोगकर्ता प्राथमिकताएँ।",
    paymentInfo: "भुगतान जानकारी: सुरक्षित गेटवे के माध्यम से संसाधित भुगतान विवरण।",
    technicalData: "तकनीकी डेटा: IP पता, ब्राउज़र प्रकार, डिवाइस जानकारी।",
    usageData: "उपयोग डेटा: देखे गए पेज, खोजें और क्लिक व्यवहार।",
    cookiesTracking: "कुकीज़ और ट्रैकिंग: कुकीज़ और एनालिटिक्स टूल्स से एकत्र जानकारी।",
    privacyInfoDesc: "हम निम्नलिखित प्रकार की जानकारी एकत्र करते हैं: व्यक्तिगत जानकारी, खाता जानकारी, भुगतान जानकारी, तकनीकी डेटा, उपयोग डेटा, कुकीज़ और ट्रैकिंग।",
    privacyUse: "3. हम आपकी जानकारी का उपयोग कैसे करते हैं",
    privacyUseDesc: "हम आपकी जानकारी का उपयोग सेवाओं को प्रदान और सुधारने, अपडेट भेजने, उपयोग विश्लेषण करने और कानूनी दायित्वों का पालन करने के लिए करते हैं।",
    privacyUseItem1: "कीमत तुलना सहित हमारी सेवाएँ प्रदान करना और सुधारना।",
    privacyUseItem2: "अपडेट, ऑफ़र और प्रचार सामग्री भेजना।",
    privacyUseItem3: "यूज़र अनुभव बेहतर बनाने के लिए उपयोग पैटर्न का विश्लेषण करना।",
    privacyUseItem4: "कानूनी दायित्वों का पालन करना और धोखाधड़ी रोकना।",
    privacyShare: "4. जानकारी साझा करना",
    privacyShareDesc: "हम आपकी व्यक्तिगत जानकारी को नहीं बेचते। डेटा को तीसरे पक्ष की सेवाओं, कानूनी अधिकारियों या व्यापारिक साझेदारों के साथ साझा किया जा सकता है।",
    privacyShareItem1: "तृतीय-पक्ष सेवा प्रदाता (पेमेंट गेटवे, एनालिटिक्स टूल्स)।",
    privacyShareItem2: "कानून द्वारा आवश्यक होने पर कानूनी प्राधिकरण।",
    privacyShareItem3: "विलय या अधिग्रहण की स्थिति में व्यावसायिक साझेदार।",
    privacySecurity: "5. डेटा सुरक्षा",
    privacySecurityDesc: "हम आपके डेटा की सुरक्षा के लिए उचित उपाय लागू करते हैं, लेकिन कोई सिस्टम 100% सुरक्षित नहीं है।",
    privacyCookies: "6. कुकीज़ और ट्रैकिंग",
    privacyCookiesDesc: "कुकीज़ अनुभव सुधारने और ट्रैफिक विश्लेषण में मदद करती हैं। आप अपने ब्राउज़र सेटिंग में कुकीज़ अक्षम कर सकते हैं।",
    privacyRights: "7. आपके अधिकार",
    privacyRightsDesc: "आप अपने डेटा को एक्सेस, सुधार या डिलीट कर सकते हैं और मार्केटिंग से ऑप्ट-आउट कर सकते हैं। संपर्क करें: support@flipzon.com।",
    privacyRightsItem1: "अपने व्यक्तिगत डेटा को एक्सेस, सुधार या हटाने का अधिकार।",
    privacyRightsItem2: "मार्केटिंग संचार से ऑप्ट-आउट करने का अधिकार।",
    privacyRightsItem3: "आपके डेटा के उपयोग की जानकारी माँगने का अधिकार।",
    privacyThirdParty: "8. तृतीय-पक्ष लिंक",
    privacyThirdPartyDesc: "हम लिंक किए गए तृतीय-पक्ष वेबसाइटों की गोपनीयता प्रथाओं के लिए जिम्मेदार नहीं हैं।",
    privacyChildren: "9. बच्चों की गोपनीयता",
    privacyChildrenDesc: "Flipzon 13 साल से कम उम्र के बच्चों के लिए नहीं है। हम जानबूझकर उनका डेटा नहीं एकत्र करते।",
    privacyChanges: "10. इस नीति में बदलाव",
    privacyChangesDesc: "हम समय-समय पर गोपनीयता नीति अपडेट कर सकते हैं। अपडेट्स इस पेज पर पोस्ट किए जाएंगे।",
    privacyContact: "11. हमसे संपर्क करें",
    privacyContactDesc: "इस नीति के बारे में प्रश्नों के लिए संपर्क करें: support@flipzon.com।",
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
    footerBottom: "&copy; 2025 Flipzon पैसे बचाएं, समझदारी से खरीदारी करें"
  }
};

function setLanguage(lang) {
  currentLanguage = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  localStorage.setItem("language", lang);
}

function setupLanguageSwitcher() {
    const langBtn = document.getElementById('languageBtn');
    const langDropdown = document.getElementById('languageDropdown');

    if (!langBtn || !langDropdown) return;

    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('active');
    });

    document.addEventListener('click', () => {
        langDropdown.classList.remove('active');
    });

    document.querySelectorAll('.language-dropdown .dropdown-item')
        .forEach(item => {
            item.addEventListener('click', () => {
                const lang = item.dataset.lang;
                setLanguage(lang);
                langDropdown.classList.remove('active');
            });
        });

    const savedLang = localStorage.getItem('language') || 'en';
    setLanguage(savedLang);
}

/**
 * Theme Toggle
 */
function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');

    if (!themeToggle) return;

    const themeIcon = themeToggle.querySelector('.theme-icon');

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeIcon.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        themeIcon.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.getElementById("themeToggle");

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-theme");

            const isDark = document.body.classList.contains("dark-theme");
            localStorage.setItem("theme", isDark ? "dark" : "light");
        });
    }
});
