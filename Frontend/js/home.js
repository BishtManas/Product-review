
/**
 * Homepage functionality
 */
console.log("home.js loaded");

// Check if user is logged in
window.addEventListener('DOMContentLoaded', () => {
    setupThemeToggle();      // ✅ run FIRST
    initializeCarousel();

    
    try {
        checkLoginStatus();
        setupEventListeners();
    } catch (e) {
        console.error("Login system error:", e);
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


function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  const badge = document.getElementById("cart-count");
  if (badge) badge.textContent = count;
}

updateCartCount();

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
