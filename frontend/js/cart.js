const CART_KEY = "phone_store_cart";

export function getCart() {
  const cart = localStorage.getItem(CART_KEY);
  return cart ? JSON.parse(cart) : [];
}

export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(item => item._id === product._id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart(cart);
  updateCartCount();
}

export function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item._id !== productId);
  saveCart(cart);
  updateCartCount();
}

export function updateQty(productId, newQty) {
  const cart = getCart();
  const item = cart.find(i => i._id === productId);
  if (item) {
    item.qty = Math.max(1, newQty);
    saveCart(cart);
    updateCartCount();
  }
}

export function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const counters = document.querySelectorAll(".cart-count");
  counters.forEach(el => {
    el.textContent = count;
    el.hidden = count === 0;
  });
}