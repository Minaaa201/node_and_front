import { apiRequest } from "./api.js";
import { requireAuth, logout } from "./auth.js";

const grid = document.getElementById("products-grid");
const errorEl = document.getElementById("error");
const emptyState = document.getElementById("empty-state");
const countEl = document.getElementById("products-count");

document.getElementById("logout-btn").addEventListener("click", logout);

// Инициализация
(async () => {
  const user = await requireAuth();
  if (!user) return;
  
  if (user.role === "admin") {
    document.getElementById("admin-link").hidden = false;
  }

  loadProducts();
})();

async function loadProducts() {
  try {
    const products = await apiRequest("/product"); // Запрос на бэкенд

    if (!products || products.length === 0) {
      emptyState.hidden = false;
      countEl.textContent = "0 товаров";
      return;
    }

    countEl.textContent = `Найдено: ${products.length} шт.`;
    grid.innerHTML = products.map(p => createCard(p)).join("");

  } catch (err) {
    errorEl.textContent = err.message;
    errorEl.hidden = false;
  }
}

// Функция создания HTML-карточки товара
function createCard(p) {
    const specs = p.specs || {};
    const formattedPrice = new Intl.NumberFormat("ru-RU").format(p.price) + " ₽";
  
    const specItems = [
      specs.screen ? `📱 ${specs.screen}` : null,
      specs.cpu ? `⚙️ ${specs.cpu}` : null,
      specs.camera ? `📷 ${specs.camera}` : null,
      specs.ram ? `🧠 RAM: ${specs.ram}` : null,
    ].filter(Boolean).map(s => `<li>${s}</li>`).join("");
  
    return `
      <!-- 👇 Оборачиваем карточку в тег <a> со ссылкой на product.html -->
      <a href="product.html?id=${p._id}" class="product-card" style="text-decoration: none; color: inherit;">
        <div class="product-badge">${p.brand}</div>
        <h3 class="product-title">${p.title}</h3>
        <p class="product-model">${p.model} • ${p.storage} • ${p.color}</p>
        
        <div class="product-price">${formattedPrice}</div>
        
        <ul class="product-specs">
          ${specItems}
        </ul>
        
        <div class="product-stock ${p.quantity > 0 ? 'in-stock' : 'out-stock'}">
          ${p.quantity > 0 ? `✅ В наличии: ${p.quantity}` : "❌ Нет в наличии"}
        </div>
        
        <button class="btn btn-primary" onclick="event.preventDefault(); alert('Товар добавлен в корзину (заглушка)')" ${p.quantity === 0 ? 'disabled' : ''}>
          В корзину
        </button>
      </a>
    `;
  }