import { apiRequest } from "./api.js";
import { requireAuth, logout } from "./auth.js";
import { addToCart, updateCartCount } from "./cart.js"; // 👈 Подключаем корзину

const grid = document.getElementById("products-grid");
const errorEl = document.getElementById("error");
const emptyState = document.getElementById("empty-state");
const countEl = document.getElementById("products-count");

document.getElementById("logout-btn").addEventListener("click", logout);

(async () => {
  const user = await requireAuth();
  if (!user) return;
  
  if (user.role === "admin") {
    document.getElementById("admin-link").hidden = false;
  }

  updateCartCount(); // Обновляем счетчик при загрузке
  loadProducts();
})();

async function loadProducts() {
  try {
    const products = await apiRequest("/product");

    if (!products || products.length === 0) {
      emptyState.hidden = false;
      countEl.textContent = "0 товаров";
      return;
    }

    countEl.textContent = `Найдено: ${products.length} шт.`;
    // Рендерим карточки
    grid.innerHTML = products.map(p => createCardHTML(p)).join("");

  } catch (err) {
    errorEl.textContent = err.message;
    errorEl.hidden = false;
  }
}

// Функция, которая создает HTML для одной карточки
function createCardHTML(p) {
  const specs = p.specs || {};
  const formattedPrice = new Intl.NumberFormat("ru-RU").format(p.price) + " ₽";

  const specItems = [
    specs.screen ? `📱 ${specs.screen}` : null,
    specs.cpu ? `⚙️ ${specs.cpu}` : null,
    specs.camera ? `📷 ${specs.camera}` : null,
    specs.ram ? `🧠 RAM: ${specs.ram}` : null,
  ].filter(Boolean).map(s => `<li>${s}</li>`).join("");

  return `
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
      
      <button class="btn btn-primary add-to-cart-btn" data-product='${JSON.stringify(p)}' ${p.quantity === 0 ? 'disabled' : ''}>
        В корзину
      </button>
    </a>
  `;
}

// Добавляем обработчик клика на сетку (делегирование событий)
// Это лучше, чем onclick в HTML, и не ломает переход по ссылке
grid.addEventListener("click", (e) => {
  // Если кликнули на кнопку "В корзину"
  if (e.target.classList.contains("add-to-cart-btn")) {
    e.preventDefault(); // Отменяем переход по ссылке на страницу товара
    
    // Достаем данные товара из атрибута кнопки
    const productData = JSON.parse(e.target.getAttribute("data-product"));
    
    // Добавляем в корзину
    addToCart(productData);
    
    alert(`Товар "${productData.title}" добавлен в корзину!`);
  }
});