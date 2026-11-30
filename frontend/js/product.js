import { apiRequest } from "./api.js";
import { requireAuth, logout } from "./auth.js";

const detailsEl = document.getElementById("product-details");
const errorEl = document.getElementById("error");
const loadingEl = document.getElementById("loading");

document.getElementById("logout-btn").addEventListener("click", logout);

(async () => {
  const user = await requireAuth();
  if (!user) return;
  if (user.role === "admin") document.getElementById("admin-link").hidden = false;

  // Получаем ID товара из адресной строки (например: product.html?id=12345)
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");

  if (!productId) {
    errorEl.textContent = "Товар не найден (отсутствует ID)";
    errorEl.hidden = false;
    loadingEl.hidden = true;
    return;
  }

  try {
    // Запрашиваем ВСЕ товары и ищем нужный (так как у нас нет GET /api/product/:id)
    const products = await apiRequest("/product");
    const product = products.find(p => p._id === productId);

    if (!product) {
      throw new Error("Товар не найден в базе данных");
    }

    renderProduct(product);
  } catch (err) {
    errorEl.textContent = err.message;
    errorEl.hidden = false;
  } finally {
    loadingEl.hidden = true;
  }
})();

function renderProduct(p) {
  const specs = p.specs || {};
  const formattedPrice = new Intl.NumberFormat("ru-RU").format(p.price) + " ₽";

  detailsEl.innerHTML = `
    <div class="product-main">
      <h1>${p.title}</h1>
      <p class="product-model-large">${p.brand} ${p.model}</p>
      
      <div class="product-price-large">${formattedPrice}</div>
      
      <p class="product-desc">${p.description}</p>
      
      <div class="product-status ${p.quantity > 0 ? 'in-stock' : 'out-stock'}">
        ${p.quantity > 0 ? `✅ В наличии: ${p.quantity} шт.` : "❌ Нет в наличии"}
      </div>

      <button class="btn btn-primary btn-large" onclick="alert('Товар добавлен в корзину (заглушка)')" ${p.quantity === 0 ? 'disabled' : ''}>
        🛒 Добавить в корзину
      </button>
    </div>
    
    <div class="product-specs-full">
      <h3>Характеристики</h3>
      <ul>
        <li><span>Бренд:</span> <b>${p.brand}</b></li>
        <li><span>Модель:</span> <b>${p.model}</b></li>
        <li><span>Память:</span> <b>${p.storage}</b></li>
        <li><span>Цвет:</span> <b>${p.color}</b></li>
        ${specs.screen ? `<li><span>Экран:</span> <b>${specs.screen}</b></li>` : ""}
        ${specs.camera ? `<li><span>Камера:</span> <b>${specs.camera}</b></li>` : ""}
        ${specs.battery ? `<li><span>Батарея:</span> <b>${specs.battery}</b></li>` : ""}
        ${specs.os ? `<li><span>ОС:</span> <b>${specs.os}</b></li>` : ""}
        ${specs.cpu ? `<li><span>Процессор:</span> <b>${specs.cpu}</b></li>` : ""}
        ${specs.ram ? `<li><span>Оперативная память:</span> <b>${specs.ram}</b></li>` : ""}
      </ul>
    </div>
  `;

  detailsEl.hidden = false;
}