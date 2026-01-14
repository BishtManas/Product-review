/**
 * Dashboard functionality
 */

// Check if user is logged in
window.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    updateHeaderUI();
    loadUserData();
    loadStats();
    setupEventListeners();
});

/**
 * Check if user is authenticated
 */
function checkAuth() {
    const token = Storage.getToken();
    const user = Storage.getUser();
    
    if (!token || !user) {
        // User not logged in, redirect to login page
        window.location.href = 'index.html';
        return;
    }
}

const profileBtn = document.getElementById("profileBtn");
const profileDropdown = document.getElementById("profileDropdown");

profileBtn.addEventListener("click", () => {
profileDropdown.classList.toggle("active");
});

// Close when clicking outside
document.addEventListener("click", (e) => {
if (!profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
    profileDropdown.classList.remove("active");
}
});



const isLoggedIn = true; // later from backend or localStorage

if (!isLoggedIn) {
  document.querySelector(".profile-menu").style.display = "none";
}

function updateHeaderUI() {
    const user = Storage.getUser();

    const notLoggedIn = document.getElementById("notLoggedIn");
    const loggedIn = document.getElementById("loggedIn");

    const nameEl = document.getElementById("dropdownUserName");
    const emailEl = document.getElementById("dropdownUserEmail");

    const profileName = document.getElementById("profileUserName");
    if (profileName) profileName.textContent = user.full_name;

    if (!user) {
        if (notLoggedIn) notLoggedIn.style.display = "block";
        if (loggedIn) loggedIn.style.display = "none";
        return;
    }

    // User exists → show profile
    if (notLoggedIn) notLoggedIn.style.display = "none";
    if (loggedIn) loggedIn.style.display = "block";

    if (nameEl) nameEl.textContent = user.full_name;
    if (emailEl) emailEl.textContent = user.email;
}



/**
 * Load user data and display
 */
function loadUserData() {
    const user = Storage.getUser();
    
    if (user) {
        document.getElementById('userName').textContent = user.full_name || user.email;
        document.getElementById('userNameDisplay').textContent = user.full_name || 'User';
    }
}

/**
 * Load user statistics (dummy data for now)
 */
function loadStats() {
    // These will be loaded from API later
    document.getElementById('alertsCount').textContent = '0';
    document.getElementById('ordersCount').textContent = '0';
    document.getElementById('savingsAmount').textContent = '₹0';
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    
    // Search button
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    
    // Search on Enter key
    document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Image upload
    document.getElementById('imageUpload').addEventListener('change', handleImageUpload);
    
    // Remove image
    document.getElementById('removeImage').addEventListener('click', removeImage);
    
    // Category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            searchByCategory(category);
        });
    });
}

/**
 * Handle logout
 */
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        Storage.clear();
        window.location.href = 'home.html';
    }
}

/**
 * Handle product search
 */
async function handleSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (!query) {
        alert('Please enter a product name to search');
        return;
    }
    
    // Show loading
    document.getElementById('loadingIndicator').style.display = 'block';
    document.getElementById('resultsSection').style.display = 'none';
    
    // Simulate API call (replace with actual API call later)
    setTimeout(() => {
        displaySearchResults(query);
    }, 2000);
}

/**
 * Display search results
 */
function displaySearchResults(query) {
    // Hide loading
    document.getElementById('loadingIndicator').style.display = 'none';
    
    // Show results section
    document.getElementById('resultsSection').style.display = 'block';
    
    // Dummy data for demonstration
    const dummyResults = [
        {
            id: 1,
            name: `${query}`,
            platform: 'Amazon',
            price: 25999,
            image: 'https://via.placeholder.com/300x200?text=Product+Image',
            url: '#'
        },
        {
            id: 2,
            name: `${query}`,
            platform: 'Flipkart',
            price: 24999,
            image: 'https://via.placeholder.com/300x200?text=Product+Image',
            url: '#'
        },
        {
            id: 3,
            name: `${query}`,
            platform: 'Myntra',
            price: 26499,
            image: 'https://via.placeholder.com/300x200?text=Product+Image',
            url: '#'
        }
    ];
    
    const resultsContainer = document.getElementById('searchResults');
    resultsContainer.innerHTML = '';
    
    if (dummyResults.length === 0) {
        resultsContainer.innerHTML = '<p class="empty-state">No results found. Try a different search term.</p>';
        return;
    }
    
    dummyResults.forEach(product => {
        const card = createProductCard(product);
        resultsContainer.appendChild(card);
    });
}

/**
 * Create product card element
 */
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <span class="product-platform">${product.platform}</span>
        <h4 class="product-name">${product.name}</h4>
        <div class="product-price">₹${product.price.toLocaleString()}</div>
        <div class="product-actions">
            <button class="btn-small btn-view" onclick="window.open('${product.url}', '_blank')">
                View Deal
            </button>
            <button class="btn-small btn-alert" onclick="setPriceAlert(${product.id})">
                Set Alert
            </button>
        </div>
    `;
    
    return card;
}

/**
 * Handle image upload
 */
function handleImageUpload(e) {
    const file = e.target.files[0];
    
    if (file) {
        const reader = new FileReader();
        
        reader.onload = function(event) {
            const preview = document.getElementById('imagePreview');
            const previewImg = document.getElementById('previewImg');
            
            previewImg.src = event.target.result;
            preview.style.display = 'block';
            
            // TODO: Send image to backend for processing
            alert('Image upload feature coming soon! Will search for similar products.');
        };
        
        reader.readAsDataURL(file);
    }
}

/**
 * Remove uploaded image
 */
function removeImage() {
    document.getElementById('imageUpload').value = '';
    document.getElementById('imagePreview').style.display = 'none';
    document.getElementById('previewImg').src = '';
}

/**
 * Search by category
 */
function searchByCategory(category) {
    document.getElementById('searchInput').value = category;
    handleSearch();
}

/**
 * Set price alert (placeholder)
 */
function setPriceAlert(productId) {
    const targetPrice = prompt('Enter your target price (in ₹):');
    
    if (targetPrice && !isNaN(targetPrice)) {
        alert(`Price alert set! We'll notify you when the price drops to ₹${targetPrice}`);
        // TODO: Send to backend API
    }
}

// window.addEventListener("load", () => {
//     const userData = localStorage.getItem("flipzonUser");

//     if (!userData) {
//         window.location.replace("/Frontend/index.html");
//         return;
//     }

//     const user = JSON.parse(userData);

//     document.getElementById("userNameDisplay").innerText = user.name;
//     document.querySelector(".user-label").innerText = user.name;
//     document.getElementById("dropdownUserName").innerText = user.name;
//     document.getElementById("dropdownUserEmail").innerText = user.email;

//     document.getElementById("notLoggedIn").style.display = "none";
//     document.getElementById("loggedIn").style.display = "block";
// });

// Logout
// document.addEventListener("click", e => {
//     if (e.target.closest("#logoutDropdown")) {
//         localStorage.clear();
//         window.location.replace("/Frontend/index.html");
//     }
// });
