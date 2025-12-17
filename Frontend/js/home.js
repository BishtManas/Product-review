
/**
 * Homepage functionality
 */
console.log("home.js loaded");

// Check if user is logged in
window.addEventListener('DOMContentLoaded', () => {
    setupThemeToggle();      // ✅ run FIRST
    initializeCarousel();
    setupLanguageSwitcher();

    
    try {
        checkLoginStatus();
        setupEventListeners();
    } catch (e) {
        console.error("Login system error:", e);
    }
});

// Translations
let currentLanguage = "en";

function setLanguage(lang) {
  currentLanguage = lang;

  // Text content
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // Placeholder text
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  // Save preference
  localStorage.setItem("language", lang);
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  const badge = document.getElementById("cart-count");
  if (badge) badge.textContent = count;
}

updateCartCount();

const translations = {
  en: {
    // Navbar
    navHome: "Home",
    navShop: "Shop",
    navCompare: "Compare",
    navRating: "Rating",
    navFitting: "Fitting",
    login: "Login",
    signup: "Sign Up",
    dashboard: "Dashboard",
    settings: "Settings",
    logout: "Logout",

    // Hero Section
    heroTitle: "Find the Best Deals Across All Platforms",
    heroSubtitle: "Compare prices from Amazon, Flipkart, Myntra & more",
    searchPlaceholder: "Search for products, brands, or categories...",
    searchBtn: "Search",

    // Trending Section
    trendingTitle: "🔥 Trending Products",
    trendingSubtitle: "Hot deals from top platforms - Auto-updating every 5 seconds",

    // Features Section
    featuresTitle: "⚖️ Compare Prices",
    featuresSubtitle: "Compare prices of products across different platforms",

    feature1Title: "Best Price Guaranteed",
    feature1Desc: "We scan all platforms to find you the lowest price",

    feature2Title: "Review Analysis",
    feature2Desc: "Detect fake reviews and find genuine ratings",

    feature3Title: "Price History",
    feature3Desc: "Track price changes and get the best deal timing",

    feature4Title: "Image Search",
    feature4Desc: "Find products by uploading an image",

    // Categories Section
    categoriesTitle: "🏷️ Shop by Category",
    categoriesSubtitle: "Browse popular categories",

    electronics: "Electronics",
    electronicsDesc: "Phones, Laptops, TVs & More",

    clothing: "Clothing",
    clothingDesc: "Fashion for Men & Women",

    beauty: "Beauty Products",
    beautyDesc: "Makeup, Skincare & More",

    kids: "Kids",
    kidsDesc: "Toys, Clothes & Accessories",

    exploreBtn: "Explore →",

    // Fitting Section
    fittingTitle: "Find Your Perfect Fitting Clothes",
    fittingSubtitle: "Upload your measurements and get size recommendations",
    tryNowBtn: "Try Now",

    // Footer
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
    // Navbar
    navHome: "होम",
    navShop: "खरीदारी",
    navCompare: "तुलना करें",
    navRating: "रेटिंग",
    navFitting: "फिटिंग",
    login: "लॉगिन",
    signup: "साइन अप",
    dashboard: "डैशबोर्ड",
    settings: "सेटिंग्स",
    logout: "लॉगआउट",

    // Hero Section
    heroTitle: "सभी प्लेटफ़ॉर्म पर सबसे अच्छे ऑफ़र खोजें",
    heroSubtitle: "Amazon, Flipkart, Myntra और अन्य की कीमतों की तुलना करें",
    searchPlaceholder: "प्रोडक्ट, ब्रांड या कैटेगरी खोजें...",
    searchBtn: "खोजें",

    // Trending Section
    trendingTitle: "🔥 ट्रेंडिंग प्रोडक्ट्स",
    trendingSubtitle: "टॉप प्लेटफ़ॉर्म से हॉट डील्स - हर 5 सेकंड में अपडेट",

    // Features Section
    featuresTitle: "⚖️ कीमतों की तुलना करें",
    featuresSubtitle: "अलग-अलग प्लेटफ़ॉर्म पर प्रोडक्ट की कीमतें देखें",

    feature1Title: "सबसे अच्छी कीमत की गारंटी",
    feature1Desc: "हम सभी प्लेटफ़ॉर्म स्कैन करके सबसे सस्ती कीमत दिखाते हैं",

    feature2Title: "रिव्यू विश्लेषण",
    feature2Desc: "फर्जी रिव्यू पहचानें और असली रेटिंग देखें",

    feature3Title: "कीमत का इतिहास",
    feature3Desc: "कीमतों में बदलाव ट्रैक करें और सही समय पर खरीदें",

    feature4Title: "इमेज सर्च",
    feature4Desc: "तस्वीर अपलोड करके प्रोडक्ट खोजें",

    // Categories Section
    categoriesTitle: "🏷️ कैटेगरी के अनुसार खरीदें",
    categoriesSubtitle: "लोकप्रिय कैटेगरी ब्राउज़ करें",

    electronics: "इलेक्ट्रॉनिक्स",
    electronicsDesc: "मोबाइल, लैपटॉप, टीवी और अधिक",

    clothing: "कपड़े",
    clothingDesc: "पुरुष और महिला फैशन",

    beauty: "ब्यूटी प्रोडक्ट्स",
    beautyDesc: "मेकअप, स्किनकेयर और अधिक",

    kids: "बच्चों के लिए",
    kidsDesc: "खिलौने, कपड़े और एक्सेसरीज़",

    exploreBtn: "देखें →",

    // Fitting Section
    fittingTitle: "अपने लिए परफेक्ट फिट कपड़े खोजें",
    fittingSubtitle: "माप अपलोड करें और सही साइज की सलाह पाएं",
    tryNowBtn: "अभी आज़माएं",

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
    footerBottom: "&copy; 2025 Flipzon पैसे बचाएं, समझदारी से खरीदारी करें"
  }
};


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
                setLanguage(lang); // ✅ CORRECT FUNCTION
                langDropdown.classList.remove('active');
            });
        });

    // Load saved language on startup
    const savedLang = localStorage.getItem('language') || 'en';
    setLanguage(savedLang);
}


/**
 * Check if user is logged in
 */
function checkLoginStatus() {
    const user = Storage.getUser();
    const token = Storage.getToken();
    
    if (user && token) {
        // User is logged in
        document.getElementById('notLoggedIn').style.display = 'none';
        document.getElementById('loggedIn').style.display = 'block';
        document.getElementById('dropdownUserName').textContent = user.full_name || 'User';
        document.getElementById('dropdownUserEmail').textContent = user.email;
    } else {
        // User is not logged in
        document.getElementById('notLoggedIn').style.display = 'block';
        document.getElementById('loggedIn').style.display = 'none';
    }
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    // Profile dropdown toggle
    const profileBtn = document.getElementById('profileBtn');
    const profileDropdown = document.getElementById('profileDropdown');
    
    profileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        profileDropdown.classList.toggle('active');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
            profileDropdown.classList.remove('active');
        }
    });
    
    // Logout
    document.getElementById('logoutDropdown')?.addEventListener('click', (e) => {
        e.preventDefault();
        if (confirm('Are you sure you want to logout?')) {
            Storage.clear();
            window.location.reload();
        }
    });
    
    // Search
    document.getElementById('homeSearchBtn').addEventListener('click', handleSearch);
    document.getElementById('homeSearchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Category cards
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.target.closest('.category-card-large').querySelector('h3').textContent.trim();
            searchCategory(category);
        });
    });
}

/**
 * Handle search
 */
function handleSearch() {
    const query = document.getElementById('homeSearchInput').value.trim();
    
    if (!query) {
        alert('Please enter a search term');
        return;
    }
    
    // Check if user is logged in
    const token = Storage.getToken();
    
    if (token) {
        // Logged in - go to dashboard with search
        window.location.href = `dashboard.html?search=${encodeURIComponent(query)}`;
    } else {
        // Not logged in - show login prompt
        if (confirm('Please login to search products. Would you like to login now?')) {
            window.location.href = 'index.html';
        }
    }
}

/**
 * Search by category
 */
function searchCategory(category) {
    const token = Storage.getToken();
    
    if (token) {
        window.location.href = `dashboard.html?category=${encodeURIComponent(category)}`;
    } else {
        if (confirm('Please login to browse products. Would you like to login now?')) {
            window.location.href = 'index.html';
        }
    }
}

/**
 * Initialize Carousel
 */
let currentSlide = 0;
let autoSlideInterval;

function initializeCarousel() {
    const track = document.getElementById('carouselTrack');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicatorsContainer = document.getElementById('carouselIndicators');
    
    const totalSlides = slides.length;
    const slidesToShow = getSlidesToShow();
    const maxSlide = totalSlides - slidesToShow;
    
    // Create indicators
    for (let i = 0; i <= maxSlide; i++) {
        const indicator = document.createElement('div');
        indicator.className = 'indicator';
        if (i === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => goToSlide(i));
        indicatorsContainer.appendChild(indicator);
    }
    
    // Previous button
    prevBtn.addEventListener('click', () => {
        if (currentSlide > 0) {
            currentSlide--;
            updateCarousel();
        }
    });
    
    // Next button
    nextBtn.addEventListener('click', () => {
        if (currentSlide < maxSlide) {
            currentSlide++;
            updateCarousel();
        }
    });
    
    // Auto slide every 5 seconds
    startAutoSlide();
    
    // Pause on hover
    track.addEventListener('mouseenter', stopAutoSlide);
    track.addEventListener('mouseleave', startAutoSlide);
}

function getSlidesToShow() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 968) return 2;
    return 3;
}

function updateCarousel() {
    const track = document.getElementById('carouselTrack');
    const slideWidth = 100 / getSlidesToShow();
    track.style.transform = `translateX(-${currentSlide * slideWidth}%)`;
    
    // Update indicators
    document.querySelectorAll('.indicator').forEach((ind, index) => {
        ind.classList.toggle('active', index === currentSlide);
    });
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

function startAutoSlide() {
    stopAutoSlide(); // Clear any existing interval
    autoSlideInterval = setInterval(() => {
        const maxSlide = document.querySelectorAll('.carousel-slide').length - getSlidesToShow();
        if (currentSlide < maxSlide) {
            currentSlide++;
        } else {
            currentSlide = 0;
        }
        updateCarousel();
    }, 5000); // 5 seconds
}

function stopAutoSlide() {
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
    }
}

// Restart carousel on window resize
window.addEventListener('resize', () => {
    updateCarousel();
});

/**
 * Theme Toggle
 */
function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');

    if (!themeToggle) {
        console.error("Theme toggle button not found");
        return;
    }

    const themeIcon = themeToggle.querySelector('.theme-icon');

    // Load saved theme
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

        console.log("Theme toggled:", isDark ? "dark" : "light");
    });
}

// Search functionality
function handleSearch() {
    const query = document.getElementById('homeSearchInput').value.trim();
    if (!query) {
        alert('Please enter a search term');
        return;
    }
    // Send user to shop.html with query in URL
    window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
}


// Add event listeners
document.getElementById('homeSearchBtn').addEventListener('click', handleSearch);
document.getElementById('homeSearchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});
