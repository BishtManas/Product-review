
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

/* =========================
  ADD TO CART (SHOP PAGE)
========================= */

document.addEventListener("click", function (e) {
  if (!e.target.classList.contains("add-cart-btn")) return;

  const btn = e.target;
  const cart = getCart();

  const product = {
    id: btn.dataset.id,
    name: btn.dataset.name,
    price: Number(btn.dataset.price),
    image: btn.dataset.image,
    qty: 1
  };

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push(product);
  }

  saveCart(cart);

  btn.textContent = "✅ Added";
  btn.disabled = true;
});

/* =========================
   GLOBAL THEME + LANGUAGE
========================= */

/* =========================
   GLOBAL THEME + LANGUAGE
========================= */

/* ---------- TRANSLATIONS ---------- */

window.translations = {
  en: {
    /* NAV */
    navHome: "Home",
    navShop: "Shop",
    navCompare: "Compare",
    navRating: "Rating",
    navFitting: "Fitting",

    /* HOME */
    heroTitle: "Find the Best Deals Across All Platforms",
    heroSubtitle: "Compare prices from Amazon, Flipkart, Myntra & more",

    /* SHOP */
    shopTitle: "🛍️ Shop from Multiple Apps",
    shopSubtitle: "Compare price from different platforms and choose from your preferred platform and get the best deal instantly",
    bestPrice: "Best Price:",
    addToCart: "➕ Add to Cart",
    addedToCart: "✅ Added",

    /* ABOUT */
    aboutTitle: "About Flipzon",
    aboutSubtitle: "Making smart shopping simple, transparent, and affordable.",

    /* FOOTER */
    footerDesc: "Your one-stop solution for price comparison and smart shopping",
    quickLinks: "Quick Links",
    terms: "Terms of Service",
    footerBottom: "Save money, shop smarter.",

    /* WEBSITE */
    amazon: "Amazon",
    flipkart: "Flipkart",
    myntra: "Myntra",
    ajio: "Ajio",
    acer: "Acer",
    nykaa: "nykaa",
    croma: "Croma",
    bewakoof: "Bewakoof.com",
  },

  hi: {
    /* NAV */
    navHome: "होम",
    navShop: "खरीदारी",
    navCompare: "तुलना",
    navRating: "रेटिंग",
    navFitting: "फिटिंग",

    /* HOME */
    heroTitle: "सभी प्लेटफॉर्म पर सबसे अच्छे सौदे खोजें",
    heroSubtitle: "Amazon, Flipkart, Myntra आदि की कीमतों की तुलना करें",

    /* SHOP */
    shopTitle: "🛍️ कई ऐप्स से खरीदारी करें",
    shopSubtitle: "विभिन्न प्लेटफार्मों से कीमतों की तुलना करें और अपनी पसंदीदा प्लेटफॉर्म से सबसे अच्छा सौदा तुरंत प्राप्त करें",
    bestPrice: "सर्वश्रेष्ठ कीमत:",
    addToCart: "➕ कार्ट में जोड़ें",
    addedToCart: "✅ जोड़ा गया",

    /* ABOUT */
    aboutTitle: "Flipzon के बारे में",
    aboutSubtitle: "स्मार्ट शॉपिंग को आसान और किफायती बनाना।",

    /* FOOTER */
    footerDesc: "कीमत तुलना और स्मार्ट शॉपिंग का एक ही प्लेटफॉर्म",
    quickLinks: "क्विक लिंक",
    terms: "सेवा की शर्तें",
    footerBottom: "पैसे बचाएं, समझदारी से खरीदारी करें",

    /* WEBSITE */
    amazon: "अमेज़न",
    flipkart: "फ्लिपकार्ट",
    myntra: "मिंत्रा",
    ajio: "एजियो",
    acer: "एसर",
    nykaa: "नायका",
    croma: "क्रोमा",
    bewakoof: "बेवकूफ.कॉम",
  }
};

/* ---------- LANGUAGE LOGIC ---------- */

window.currentLanguage = "en";

function setLanguage(lang) {
  window.currentLanguage = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (window.translations[lang] && window.translations[lang][key]) {
      el.textContent = window.translations[lang][key];
    }
  });

  localStorage.setItem("language", lang);
}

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
  const savedLang = localStorage.getItem("language") || "en";
  setLanguage(savedLang);
  applyTheme();
});

// Grab search query from URL
const params = new URLSearchParams(window.location.search);
const searchQuery = params.get('search')?.toLowerCase() || '';

const products = document.querySelectorAll('.product-card');

function filterProducts(query) {
    products.forEach(product => {
        const name = product.dataset.name.toLowerCase();
        if (name.includes(query)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// Run filter on page load
if (searchQuery) {
    filterProducts(searchQuery);
}
