import { getCart, removeFromCart, updateQty } from "./cart.js";
import { requireAuth, logout } from "./auth.js";
import { apiRequest } from "./api.js";

const itemsContainer = document.getElementById("cart-items");
const summaryCount = document.getElementById("summary-count");
const summaryTotal = document.getElementById("summary-total");
const emptyState = document.getElementById("empty-cart");
const cartContent = document.getElementById("cart-content");
const checkoutBtn = document.getElementById("checkout-btn");

document.getElementById("logout-btn").addEventListener("click", logout);

(async () => {
  const user = await requireAuth();
  if (!user) return;
  if (user.role === "admin") document.getElementById("admin-link").hidden = false;
  renderCart();
})();

function renderCart() {
  const cart = getCart();
  if (cart.length === 0) {
    emptyState.hidden = false;
    cartContent.hidden = true;
    return;
  }
  emptyState.hidden = true;
  cartContent.hidden = false;
  
  let total = 0;
  let count = 0;

  itemsContainer.innerHTML = cart.map(item => {
    total += item.price * item.qty;
    count += item.qty;
    const formattedPrice = new Intl.NumberFormat("ru-RU").format(item.price) + " ₽";
    
    return `
      <div class="cart-item card">
        <div class="cart-item-info">
          <h4>${item.title}</h4>
          <p class="muted">${item.storage} • ${item.color}</p>
          <p class="cart-item-price">${formattedPrice}</p>
        </div>
        <div class="cart-item-controls">
          <input type="number" min="1" value="${item.qty}" onchange="window.changeQty('${item._id}', this.value)" />
          <button class="btn btn-ghost" onclick="window.removeItem('${item._id}')">Удалить</button>
        </div>
      </div>
    `;
  }).join("");

  summaryCount.textContent = count;
  summaryTotal.textContent = new Intl.NumberFormat("ru-RU").format(total) + " ₽";
}

window.removeItem = (id) => {
  removeFromCart(id);
  renderCart();
};

window.changeQty = (id, qty) => {
  updateQty(id, parseInt(qty));
  renderCart();
};

checkoutBtn.addEventListener("click", async () => {
  const cart = getCart();
  if (cart.length === 0) return;

  try {
    checkoutBtn.disabled = true;
    checkoutBtn.textContent = "Оформляем...";

    // Отправляем заказ на бэкенд
    await apiRequest("/order", {
      method: "POST",
      body: { items: cart },
      auth: true, 
    });

    localStorage.removeItem("phone_store_cart");
    alert("Заказ успешно оформлен!");
    window.location.href = "catalog.html";

  } catch (err) {
    alert("Ошибка при оформлении: " + err.message);
    checkoutBtn.disabled = false;
    checkoutBtn.textContent = "Оформить заказ";
  }
});