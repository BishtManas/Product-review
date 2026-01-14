document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("access_token");

  // if (!token) {
  //   window.location.replace("index.html");
  //   return;
  // }

  if (typeof checkLoginStatus === "function") {
    checkLoginStatus();
  }
});

// Home Page JavaScript

document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] DOMContentLoaded fired")

  // Theme Toggle
  initThemeToggle()

  // Profile Dropdown
  initProfileDropdown()

  // Hero Carousel with Auto-swipe
  initHeroCarousel()

  // Check Login Status
  checkLoginStatus()

  // Search Functionality
  initSearch()
})

// Theme Toggle
function initThemeToggle() {
  const themeToggle = document.getElementById("themeToggle")
  const savedTheme = localStorage.getItem("theme") || "light"

  document.body.setAttribute("data-theme", savedTheme)
  updateThemeIcon(savedTheme)

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.body.getAttribute("data-theme")
      const newTheme = currentTheme === "dark" ? "light" : "dark"

      document.body.setAttribute("data-theme", newTheme)
      localStorage.setItem("theme", newTheme)
      updateThemeIcon(newTheme)
    })
  }
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById("themeToggle")
  if (themeToggle) {
    if (theme === "dark") {
      themeToggle.innerHTML = `
                <svg class="theme-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
            `
    } else {
      themeToggle.innerHTML = `
                <svg class="theme-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="5"></circle>
                    <line x1="12" y1="1" x2="12" y2="3"></line>
                    <line x1="12" y1="21" x2="12" y2="23"></line>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                    <line x1="1" y1="12" x2="3" y2="12"></line>
                    <line x1="21" y1="12" x2="23" y2="12"></line>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
            `
    }
  }
}

// Profile Dropdown
function initProfileDropdown() {
  const profileBtn = document.getElementById("profileBtn")
  const profileDropdown = document.getElementById("profileDropdown")

  if (profileBtn && profileDropdown) {
    profileBtn.addEventListener("click", (e) => {
      e.stopPropagation()
      profileDropdown.classList.toggle("active")
    })

    document.addEventListener("click", (e) => {
      if (!profileDropdown.contains(e.target) && !profileBtn.contains(e.target)) {
        profileDropdown.classList.remove("active")
      }
    })
  }

  // Logout functionality
  const logoutBtn = document.getElementById("logoutDropdown")
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault()
      localStorage.removeItem("isLoggedIn")
      localStorage.removeItem("userName")
      localStorage.removeItem("userEmail")
      window.location.reload()
    })
  }
}

//nav pill 
  const navPills = document.querySelectorAll(".nav-pill");
  const path = window.location.pathname;
  const currentPage = path.substring(path.lastIndexOf("/") + 1);

  // remove active from all first (important!)
  navPills.forEach(pill => pill.classList.remove("active"));

  navPills.forEach(pill => {
    if (pill.getAttribute("href") === currentPage) {
      pill.classList.add("active");
    }
  });

// Hero Carousel with Auto-swipe
function initHeroCarousel() {
  const track = document.getElementById("heroCarouselTrack")
  const prevBtn = document.getElementById("heroPrev")
  const nextBtn = document.getElementById("heroNext")
  const indicators = document.getElementById("heroIndicators")

  if (!track) return

  const slides = track.querySelectorAll(".carousel-slide")
  const dots = indicators.querySelectorAll(".dot")
  let currentIndex = 0
  let autoSlideInterval

  function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex)
    })
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length
    updateCarousel()
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length
    updateCarousel()
  }

  function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 4000)
  }

  function stopAutoSlide() {
    clearInterval(autoSlideInterval)
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      stopAutoSlide()
      nextSlide()
      startAutoSlide()
    })
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      stopAutoSlide()
      prevSlide()
      startAutoSlide()
    })
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      stopAutoSlide()
      currentIndex = index
      updateCarousel()
      startAutoSlide()
    })
  })

  // Start auto-slide
  startAutoSlide()

  // Pause on hover
  track.addEventListener("mouseenter", stopAutoSlide)
  track.addEventListener("mouseleave", startAutoSlide)
}

// Check Login Status
function checkLoginStatus() {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("access_token");

  const notLoggedInDiv = document.getElementById("notLoggedIn");
  const loggedInDiv = document.getElementById("loggedIn");
  const userNameEl = document.getElementById("dropdownUserName");
  const userEmailEl = document.getElementById("dropdownUserEmail");

  const userLabelEl = document.querySelector(".user-label");

  if (user && token) {
    if (notLoggedInDiv) notLoggedInDiv.style.display = "none";
    if (loggedInDiv) loggedInDiv.style.display = "block";

    if (userNameEl) userNameEl.textContent = user.full_name;
    if (userEmailEl) userEmailEl.textContent = user.email;

    if (userLabelEl) userLabelEl.textContent = user.full_name;

  } else {
    // clean broken state
    localStorage.removeItem("user");
    localStorage.removeItem("access_token");

    if (notLoggedInDiv) notLoggedInDiv.style.display = "block";
    if (loggedInDiv) loggedInDiv.style.display = "none";
  }
}



// Search Functionality

function initSearch() {
  const searchInput = document.getElementById("navSearchInput");
  if (!searchInput) return;

  searchInput.addEventListener("keydown", async (e) => {
    if (e.key === "Enter") {
      const query = searchInput.value.trim();
      if (!query) return;

      console.log("Searching:", query);

      try {
        const res = await ProductsAPI.searchProduct(query);

        if (res.success && res.data.count > 0) {
          // save backend data
          localStorage.setItem(
            "searchResults",
            JSON.stringify(res.data.data)
          );
          localStorage.setItem("searchQuery", query);

          // redirect
          window.location.href = "search.html";
        } else {
          alert("No products found");
        }
      } catch (err) {
        console.error(err);
        alert("Search failed");
      }
    }
  });
}

// function initSearch() {
//   const searchInput = document.getElementById("navSearchInput")

//   if (searchInput) {
//     searchInput.addEventListener("keypress", (e) => {
//       if (e.key === "Enter") {
//         const query = searchInput.value.trim()
//         if (query) {
//           window.location.href = `shop.html?search=${encodeURIComponent(query)}`
//         }
//       }
//     })
//   }
// }
const logoutBtn = document.getElementById("logoutDropdown");

if (logoutBtn) {
  logoutBtn.addEventListener("click", (e) => {
    e.preventDefault();

    localStorage.removeItem("access_token");
    localStorage.removeItem("user");

    window.location.href = "/Frontend/pages_future/login.html";
  });
}


// Cart functionality placeholder         
function openCart() {
  alert("Cart feature coming soon!")
}
