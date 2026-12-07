// ---------- Config ----------
const API_URL = "https://fakestoreapi.com/products";
const TAX_RATE = 0.1;            // 10% tax
const SHIPPING_FEE = 5;          // flat shipping fee
const FREE_SHIPPING_OVER = 100;  // free shipping above this subtotal
const CART_KEY = "shopease-cart";

// ---------- State ----------
let products = [];               // all products from the API
let cart = [];                   // [{ id, qty }]
let currentCategory = "all";
let searchTerm = "";
let sortBy = "default";

// ---------- DOM ----------
const $ = (id) => document.getElementById(id);
const grid = $("product-grid");
const statusEl = $("status");
const cartBadge = $("cart-badge");
const drawer = $("cart-drawer");
const overlay = $("overlay");
const cartItemsEl = $("cart-items");
const modal = $("modal");

// ---------- Helpers ----------
const money = (n) => "$" + n.toFixed(2);

// Map the API's categories into the 3 groups we show
function categoryGroup(product) {
  if (product.category === "electronics") return "electronics";
  if (product.category === "jewelery") return "jewelry";
  return "clothing"; // men's + women's clothing
}

function getBadge(product) {
  if (product.rating.rate >= 4.5) return { text: "Top Rated", cls: "" };
  if (product.rating.count >= 400) return { text: "Best Seller", cls: "hot" };
  return null;
}

function stars(rate) {
  const full = Math.round(rate);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1500);
}

// ---------- Fetch products ----------
async function fetchProducts() {
  statusEl.textContent = "Loading products...";
  grid.innerHTML = "";
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Server error: " + response.status);
    products = await response.json();
    statusEl.textContent = "";
    renderProducts();
    renderCart(); // cart needs product data to display items
  } catch (error) {
    statusEl.textContent = "Could not load products. Check your internet connection.";
    const retry = document.createElement("button");
    retry.textContent = "Retry";
    retry.addEventListener("click", fetchProducts);
    statusEl.appendChild(retry);
  }
}

// ---------- Products: filter, search, sort, render ----------
function getVisibleProducts() {
  let list = products.filter((p) => {
    const matchesCategory = currentCategory === "all" || categoryGroup(p) === currentCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
  if (sortBy === "rating") list.sort((a, b) => b.rating.rate - a.rating.rate);
  return list;
}

function renderProducts() {
  const list = getVisibleProducts();
  grid.innerHTML = "";

  if (list.length === 0 && products.length > 0) {
    statusEl.textContent = "No products match your search.";
    return;
  }
  statusEl.textContent = "";

  list.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const badge = getBadge(product);
    if (badge) {
      const badgeEl = document.createElement("span");
      badgeEl.className = "badge " + badge.cls;
      badgeEl.textContent = badge.text;
      card.appendChild(badgeEl);
    }

    const imgWrap = document.createElement("div");
    imgWrap.className = "product-img";
    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.title;
    img.loading = "lazy";
    imgWrap.appendChild(img);

    const title = document.createElement("h3");
    title.className = "product-title";
    title.textContent = product.title;

    const category = document.createElement("div");
    category.className = "product-category";
    category.textContent = product.category;

    const rating = document.createElement("div");
    rating.className = "rating";
    rating.textContent = stars(product.rating.rate);
    const count = document.createElement("span");
    count.textContent = product.rating.rate + " (" + product.rating.count + ")";
    rating.appendChild(count);

    const price = document.createElement("div");
    price.className = "price";
    price.textContent = money(product.price);

    const btn = document.createElement("button");
    btn.className = "add-btn";
    btn.textContent = "Add to Cart";
    btn.addEventListener("click", () => addToCart(product.id));

    card.append(imgWrap, title, category, rating, price, btn);
    grid.appendChild(card);
  });
}

// ---------- Cart logic ----------
function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function loadCart() {
  try {
    cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (error) {
    cart = [];
  }
}

function addToCart(id) {
  const item = cart.find((i) => i.id === id);
  if (item) item.qty += 1;
  else cart.push({ id, qty: 1 });
  saveCart();
  renderCart();
  showToast("Added to cart");
  cartBadge.classList.remove("bump");
  void cartBadge.offsetWidth; // restart the animation
  cartBadge.classList.add("bump");
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id);
  saveCart();
  renderCart();
}

function updateQuantity(id, change) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += change;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  saveCart();
  renderCart();
}

function calculateTotal() {
  const subtotal = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);
    return product ? sum + product.price * item.qty : sum;
  }, 0);
  const tax = subtotal * TAX_RATE;
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;
  return { subtotal, tax, shipping, total: subtotal + tax + shipping };
}

function renderCart() {
  cartItemsEl.innerHTML = "";

  // badge counter on the navbar
  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  cartBadge.textContent = totalQty;

  if (cart.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-cart";
    empty.textContent = "Your cart is empty.";
    cartItemsEl.appendChild(empty);
  }

  cart.forEach((item) => {
    const product = products.find((p) => p.id === item.id);
    if (!product) return;

    const row = document.createElement("div");
    row.className = "cart-item";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.title;

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const title = document.createElement("div");
    title.className = "cart-item-title";
    title.textContent = product.title;

    const price = document.createElement("div");
    price.className = "cart-item-price";
    price.textContent = money(product.price) + " × " + item.qty + " = " + money(product.price * item.qty);

    const qty = document.createElement("div");
    qty.className = "qty";

    const minus = document.createElement("button");
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Decrease quantity");
    minus.addEventListener("click", () => updateQuantity(item.id, -1));

    const num = document.createElement("span");
    num.textContent = item.qty;

    const plus = document.createElement("button");
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Increase quantity");
    plus.addEventListener("click", () => updateQuantity(item.id, 1));

    const remove = document.createElement("button");
    remove.className = "remove-btn";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => removeFromCart(item.id));

    qty.append(minus, num, plus, remove);
    info.append(title, price, qty);
    row.append(img, info);
    cartItemsEl.appendChild(row);
  });

  const totals = calculateTotal();
  $("subtotal").textContent = money(totals.subtotal);
  $("tax").textContent = money(totals.tax);
  $("shipping").textContent = totals.shipping === 0 ? "Free" : money(totals.shipping);
  $("total").textContent = money(totals.total);
}

// ---------- Drawer ----------
function openDrawer() {
  drawer.classList.add("open");
  overlay.classList.add("open");
}
function closeDrawer() {
  drawer.classList.remove("open");
  overlay.classList.remove("open");
}

// ---------- Checkout modal ----------
function openCheckout() {
  if (cart.length === 0) {
    showToast("Your cart is empty");
    return;
  }
  $("modal-total").textContent = "Order total: " + money(calculateTotal().total);
  $("checkout-view").classList.remove("hidden");
  $("confirm-view").classList.add("hidden");
  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

function placeOrder(event) {
  event.preventDefault();
  const name = $("name-input").value.trim();
  const orderNumber = "SE-" + Math.floor(100000 + Math.random() * 900000);
  const total = money(calculateTotal().total);

  $("confirm-text").textContent =
    "Thank you, " + name + "! Order " + orderNumber + " for " + total + " has been placed.";

  cart = [];
  saveCart();
  renderCart();
  closeDrawer();
  $("checkout-form").reset();
  $("checkout-view").classList.add("hidden");
  $("confirm-view").classList.remove("hidden");
}

// ---------- Event listeners ----------
$("cart-toggle").addEventListener("click", openDrawer);
$("cart-close").addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);
$("checkout-btn").addEventListener("click", openCheckout);
$("clear-cart-btn").addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
});
$("checkout-form").addEventListener("submit", placeOrder);
$("modal-cancel").addEventListener("click", closeModal);
$("confirm-close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeDrawer(); closeModal(); }
});

$("search-input").addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderProducts();
});
$("sort-select").addEventListener("change", (e) => {
  sortBy = e.target.value;
  renderProducts();
});
document.querySelectorAll(".cat-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentCategory = btn.dataset.category;
    document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts();
  });
});

// ---------- Start ----------
loadCart();
renderCart();
fetchProducts();
