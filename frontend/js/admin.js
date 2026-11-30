import { apiRequest } from "./api.js";
import { requireAuth, logout } from "./auth.js";

const form = document.getElementById("product-form");
const errorEl = document.getElementById("error");
const successEl = document.getElementById("success");

document.getElementById("logout-btn").addEventListener("click", logout);

(async () => {
  const user = await requireAuth();
  if (!user) return;
  if (user.role !== "admin") {
    alert("Доступ только для администраторов");
    window.location.href = "profile.html";
  }
})();

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorEl.hidden = true;
  successEl.hidden = true;

  const fd = new FormData(form);

  const payload = {
    brand: fd.get("brand").trim(),
    model: fd.get("model").trim(),
    title: fd.get("title").trim(),
    description: fd.get("description").trim(),
    price: Number(fd.get("price")),
    quantity: Number(fd.get("quantity")),
    storage: fd.get("storage"),
    color: fd.get("color").trim(),
    screen: fd.get("screen").trim(),
    camera: fd.get("camera").trim(),
    battery: fd.get("battery").trim(),
    os: fd.get("os").trim(),
    cpu: fd.get("cpu").trim(),
    ram: fd.get("ram").trim(),
  };

  try {
    const product = await apiRequest("/product/create", {
      method: "POST",
      body: payload,
      auth: true,
    });
    successEl.textContent = `Товар создан: ${product.title} (id: ${product._id})`;
    successEl.hidden = false;
    form.reset();
  } catch (err) {
    errorEl.textContent = err.message;
    errorEl.hidden = false;
  }
});