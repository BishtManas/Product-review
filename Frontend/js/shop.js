
// function getCart() {
//   return JSON.parse(localStorage.getItem("cart")) || [];
// }

// function saveCart(cart) {
//   localStorage.setItem("cart", JSON.stringify(cart));
// }

// /* =========================
//   ADD TO CART (SHOP PAGE)
// ========================= */

// document.addEventListener("click", function (e) {
//   if (!e.target.classList.contains("add-cart-btn")) return;

//   const btn = e.target;
//   const cart = getCart();

//   const product = {
//     id: btn.dataset.id,
//     name: btn.dataset.name,
//     price: Number(btn.dataset.price),
//     image: btn.dataset.image,
//     qty: 1
//   };

//   const existing = cart.find(item => item.id === product.id);

//   if (existing) {
//     existing.qty += 1;
//   } else {
//     cart.push(product);
//   }

//   saveCart(cart);

//   btn.textContent = "✅ Added";
//   btn.disabled = true;
// });


document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("productsContainer");
  const title = document.getElementById("searchTitle");

  const query = localStorage.getItem("searchQuery");
  const results = JSON.parse(localStorage.getItem("searchResults")) || [];

  if (!query || results.length === 0) {
    container.innerHTML = "<p>No products to show</p>";
    return;
  }

  title.textContent = `Search results for "${query}"`;

  container.innerHTML = results.map(product => `
    <div>

      <div class="search-image">
        <img src="${product.image_url}" alt="${product.product_name}">
      </div>

      <div class="product-info">
        <h4>${product.product_name}</h4>
        <p>${product.brand} • ${product.category}</p>

        <p class="cheapest-text">
          Cheapest on ${product.cheapest_platform.platform} 
          (₹${product.cheapest_platform.price})
        </p>

        <div class="search-cards">
          ${product.platforms.map(platform => `
            <div class="platform_card ${platform.is_cheapest ? "highlight" : ""}">
              <img 
                src="images/${platform.platform.toLowerCase()}.png"
                alt="${platform.platform}"
                class="platform_logo"
              >
              <h5>${platform.platform}</h5>
              <p>₹${platform.price}</p>
              <a href="${platform.buy_link}" target="_blank">Buy Now</a>
            </div>
          `).join("")}
        </div>

      </div>
    </div>
  `).join("");
});

/* ---------- THEME ---------- */

function applyTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  } else {
    document.body.classList.remove("dark-theme");
  }
}
