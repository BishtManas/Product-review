/**
 * Advanced Product Search & Comparison System
 * This file handles all search and comparison functionality
 */

// Global variables to store search data
let selectedProducts = [];      // Stores all found products
let currentSearchQuery = '';    // Stores what user searched for
let bestDealUrl = '';          // Stores URL of best deal

/**
 * Initialize search when page loads
 */
window.addEventListener('DOMContentLoaded', () => {
    console.log('🔍 Search system initialized');
    setupSearchListeners();
});

/**
 * Setup all event listeners for search functionality
 */
function setupSearchListeners() {
    console.log('⚙️ Setting up search listeners...');
    
    // 1. Search button on dashboard
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', openPlatformModal);
        console.log('✅ Search button listener added');
    }
    
    // 2. Enter key in search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                openPlatformModal();
            }
        });
        console.log('✅ Search input Enter key listener added');
    }
    
    // 3. Platform modal close buttons
    const closePlatformBtn = document.getElementById('closePlatformModal');
    if (closePlatformBtn) {
        closePlatformBtn.addEventListener('click', closePlatformModal);
    }
    
    const cancelSearchBtn = document.getElementById('cancelPlatformSearch');
    if (cancelSearchBtn) {
        cancelSearchBtn.addEventListener('click', closePlatformModal);
    }
    
    // 4. Start search button in modal
    const startSearchBtn = document.getElementById('startPlatformSearch');
    if (startSearchBtn) {
        startSearchBtn.addEventListener('click', executePlatformSearch);
        console.log('✅ Start search button listener added');
    }
    
    // 5. Comparison modal close buttons
    const closeComparisonBtn = document.getElementById('closeComparisonModal');
    if (closeComparisonBtn) {
        closeComparisonBtn.addEventListener('click', closeComparisonModal);
    }
    
    const closeComparisonBtn2 = document.getElementById('closeComparison');
    if (closeComparisonBtn2) {
        closeComparisonBtn2.addEventListener('click', closeComparisonModal);
    }
    
    // 6. Buy from best platform button
    const buyBtn = document.getElementById('buyBestDeal');
    if (buyBtn) {
        buyBtn.addEventListener('click', buyFromBestPlatform);
    }
    
    // 7. Close modals when clicking outside
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closePlatformModal();
                closeComparisonModal();
            }
        });
    });
    
    console.log('✅ All search listeners setup complete!');
}

/**
 * STEP 1: User clicks search button
 * Opens modal to select platforms
 */
function openPlatformModal() {
    console.log('📱 Opening platform selection modal...');
    
    // Get what user typed in search box
    const query = document.getElementById('searchInput').value.trim();
    
    // Check if user entered something
    if (!query) {
        alert('⚠️ Please enter a product name to search');
        return;
    }
    
    console.log(`🔍 Search query: "${query}"`);
    
    // Store the query
    currentSearchQuery = query;
    
    // Put query in modal input too
    document.getElementById('modalSearchInput').value = query;
    
    // Show the modal
    document.getElementById('platformModal').classList.add('active');
    
    console.log('✅ Platform modal opened');
}

/**
 * Close platform selection modal
 */
function closePlatformModal() {
    console.log('❌ Closing platform modal');
    document.getElementById('platformModal').classList.remove('active');
}

/**
 * STEP 2: User clicks "Search Products" in modal
 * This actually searches the platforms
 */
async function executePlatformSearch() {
    console.log('🚀 Starting platform search...');
    
    // Get search query from modal
    const query = document.getElementById('modalSearchInput').value.trim();
    
    if (!query) {
        alert('⚠️ Please enter a search term');
        return;
    }
    
    // Get which platforms user selected
    const platformCheckboxes = document.querySelectorAll('input[name="platform"]:checked');
    const platforms = Array.from(platformCheckboxes).map(cb => cb.value);
    
    console.log('📋 Selected platforms:', platforms);
    
    if (platforms.length === 0) {
        alert('⚠️ Please select at least one platform to search');
        return;
    }
    
    // Close the modal
    closePlatformModal();
    
    // Show loading spinner
    document.getElementById('loadingIndicator').style.display = 'block';
    document.getElementById('resultsSection').style.display = 'none';
    
    console.log(`🔎 Searching "${query}" on:`, platforms);
    
    try {
        // Call the backend API
        const response = await ProductsAPI.search(query, platforms);
        
        console.log('📥 API Response:', response);
        
        // Check if search was successful
        if (response.success && response.data && response.data.success) {
            const products = response.data.data.products;
            
            console.log(`✅ Found ${products.length} products`);
            
            // Store products globally
            selectedProducts = products;
            
            // Display the results
            displaySearchResults(products, query);
            
            // If we have results from multiple platforms, auto-compare
            if (products.length >= 2) {
                console.log('📊 Auto-comparing products...');
                setTimeout(() => {
                    const productIds = products.map(p => p.id);
                    compareProducts(productIds);
                }, 1000);
            }
        } else {
            console.error('❌ Search failed:', response);
            alert(response.data?.message || 'No products found. Try different keywords.');
            document.getElementById('loadingIndicator').style.display = 'none';
        }
    } catch (error) {
        console.error('❌ Search error:', error);
        alert('Failed to search products. Please try again.');
        document.getElementById('loadingIndicator').style.display = 'none';
    }
}

/**
 * STEP 3: Display search results
 * Shows products grouped by platform
 */
function displaySearchResults(products, query) {
    console.log('📺 Displaying search results...');
    
    // Hide loading
    document.getElementById('loadingIndicator').style.display = 'none';
    
    // Show results section
    document.getElementById('resultsSection').style.display = 'block';
    
    // Get container
    const resultsContainer = document.getElementById('searchResults');
    resultsContainer.innerHTML = '';
    
    if (products.length === 0) {
        resultsContainer.innerHTML = '<p class="empty-state">😕 No products found. Try different keywords.</p>';
        return;
    }
    
    // Group products by platform
    const platformGroups = {};
    products.forEach(product => {
        if (!platformGroups[product.platform]) {
            platformGroups[product.platform] = [];
        }
        platformGroups[product.platform].push(product);
    });
    
    console.log('📦 Grouped by platforms:', Object.keys(platformGroups));
    
    // Display each platform's products
    Object.keys(platformGroups).forEach(platform => {
        // Create platform section
        const platformSection = document.createElement('div');
        platformSection.className = 'platform-section';
        
        // Platform header
        const header = document.createElement('h4');
        header.className = 'platform-header';
        header.innerHTML = `
            ${getPlatformIcon(platform)} 
            ${platform.toUpperCase()} 
            (${platformGroups[platform].length} results)
        `;
        platformSection.appendChild(header);
        
        // Products grid
        const grid = document.createElement('div');
        grid.className = 'products-grid';
        
        // Add each product card
        platformGroups[platform].forEach(product => {
            const card = createProductCard(product);
            grid.appendChild(card);
        });
        
        platformSection.appendChild(grid);
        resultsContainer.appendChild(platformSection);
    });
    
    console.log('✅ Results displayed');
}

/**
 * Get platform icon/emoji
 */
function getPlatformIcon(platform) {
    const icons = {
        'amazon': '📦',
        'flipkart': '🛒',
        'myntra': '👕'
    };
    return icons[platform] || '🏪';
}

/**
 * Create a product card element
 */
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    // Calculate discount if available
    let discountHTML = '';
    if (product.original_price && product.current_price) {
        const discount = Math.round(
            ((product.original_price - product.current_price) / product.original_price) * 100
        );
        if (discount > 0) {
            discountHTML = `
                <div class="product-original-price">
                    <span class="original">₹${parseFloat(product.original_price).toLocaleString()}</span>
                    <span class="discount">${discount}% OFF</span>
                </div>
            `;
        }
    }
    
    card.innerHTML = `
        <img 
            src="${product.image_url || 'https://via.placeholder.com/300x300?text=Product'}" 
            alt="${product.product_name}" 
            class="product-image"
            onerror="this.src='https://via.placeholder.com/300x300?text=Product+Image'"
        >
        <span class="product-platform platform-${product.platform}">
            ${product.platform.toUpperCase()}
        </span>
        <h4 class="product-name">${product.product_name}</h4>
        
        <div class="product-rating">
            <span class="stars">${'⭐'.repeat(Math.floor(product.rating || 4))}</span>
            <span class="rating-text">
                ${product.rating || 4.0} (${product.review_count || 0} reviews)
            </span>
        </div>
        
        <div class="product-price">₹${parseFloat(product.current_price).toLocaleString()}</div>
        
        ${discountHTML}
        
        <div class="product-actions">
            <button 
                class="btn-small btn-view" 
                onclick="window.open('${product.url}', '_blank')"
            >
                🔗 View Deal
            </button>
            <button 
                class="btn-small btn-alert" 
                onclick="setPriceAlert(${product.id})"
            >
                🔔 Set Alert
            </button>
        </div>
    `;
    
    return card;
}

/**
 * STEP 4: Compare products across platforms
 */
async function compareProducts(productIds) {
    console.log('📊 Comparing products:', productIds);
    
    try {
        // Call comparison API
        const response = await ProductsAPI.compare(productIds);
        
        console.log('📥 Comparison response:', response);
        
        if (response.success && response.data && response.data.success) {
            const comparison = response.data.data;
            console.log('✅ Comparison data:', comparison);
            
            // Display comparison modal
            displayComparison(comparison);
        } else {
            console.error('❌ Comparison failed:', response);
            alert(response.data?.message || 'Failed to compare products');
        }
    } catch (error) {
        console.error('❌ Comparison error:', error);
        alert('Failed to compare products. Please try again.');
    }
}

/**
 * STEP 5: Display comparison results
 */
function displayComparison(comparison) {
    console.log('💰 Displaying comparison...');
    
    // Show comparison modal
    document.getElementById('comparisonModal').classList.add('active');
    
    // --- Best Deal Banner ---
    const bestDeal = comparison.best_deal;
    const bestDealInfo = document.getElementById('bestDealInfo');
    bestDealInfo.innerHTML = `
        <div class="deal-platform">
            ${getPlatformIcon(bestDeal.platform)} ${bestDeal.platform.toUpperCase()}
        </div>
        <div class="deal-price">₹${bestDeal.price.toLocaleString()}</div>
        <div class="deal-product-name">${bestDeal.product_name}</div>
    `;
    
    // --- Comparison Table ---
    const tableContent = document.getElementById('comparisonTableContent');
    tableContent.innerHTML = '';
    
    // Sort products by price (lowest first)
    const sortedProducts = [...comparison.products].sort((a, b) => 
        parseFloat(a.current_price) - parseFloat(b.current_price)
    );
    
    sortedProducts.forEach((product, index) => {
        const isBest = index === 0; // First one is cheapest
        
        const row = document.createElement('div');
        row.className = `comparison-row ${isBest ? 'best' : ''}`;
        
        row.innerHTML = `
            <div class="platform-logo">
                <span style="font-size: 2rem;">${getPlatformIcon(product.platform)}</span>
            </div>
            <div class="product-name-compare">
                ${product.product_name}
                <br>
                <small style="color: #999;">${product.platform.toUpperCase()}</small>
            </div>
            <div class="price-compare">₹${parseFloat(product.current_price).toLocaleString()}</div>
            <div>
                ${isBest ? '<span class="best-badge">✓ BEST DEAL</span>' : ''}
            </div>
        `;
        
        tableContent.appendChild(row);
    });
    
    // --- Savings Information ---
    const savings = comparison.savings;
    const savingsInfo = document.getElementById('savingsInfo');
    savingsInfo.innerHTML = `
        <div class="savings-amount">₹${savings.amount.toLocaleString()}</div>
        <div class="savings-text">💰 You save by buying from ${bestDeal.platform.toUpperCase()}!</div>
        <div class="savings-percentage">🎉 ${savings.percentage}% Cheaper</div>
        <p style="margin-top: 1.5rem; color: #666; font-size: 1.1rem;">
            <strong>Recommendation:</strong> ${comparison.recommendation}
        </p>
    `;
    
    // Store best deal URL for buy button
    bestDealUrl = bestDeal.url;
    
    console.log('✅ Comparison displayed');
}

/**
 * Close comparison modal
 */
function closeComparisonModal() {
    console.log('❌ Closing comparison modal');
    document.getElementById('comparisonModal').classList.remove('active');
}

/**
 * Buy from best platform
 */
function buyFromBestPlatform() {
    console.log('🛒 Redirecting to best deal:', bestDealUrl);
    
    if (bestDealUrl) {
        // Open in new tab
        window.open(bestDealUrl, '_blank');
    } else {
        alert('⚠️ No product URL available');
    }
}

/**
 * Set price alert for a product
 */
function setPriceAlert(productId) {
    console.log('🔔 Setting price alert for product:', productId);
    
    const product = selectedProducts.find(p => p.id === productId);
    
    if (!product) {
        alert('⚠️ Product not found');
        return;
    }
    
    const targetPrice = prompt(
        `Set price alert for ${product.product_name}\n\n` +
        `Current price: ₹${parseFloat(product.current_price).toLocaleString()}\n\n` +
        `Enter your target price (₹):`
    );
    
    if (targetPrice && !isNaN(targetPrice)) {
        alert(`✅ Price alert set! We'll notify you when the price drops to ₹${parseFloat(targetPrice).toLocaleString()}`);
        // TODO: Send to backend API to save alert
    }
}

console.log('✅ search.js loaded successfully');