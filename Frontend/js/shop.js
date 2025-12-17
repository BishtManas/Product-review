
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

/* ---------- THEME ---------- */

function applyTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  } else {
    document.body.classList.remove("dark-theme");
  }
}
