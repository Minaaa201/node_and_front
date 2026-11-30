import { requireAuth, logout } from "./auth.js";

const errorEl = document.getElementById("error");

(async () => {
  const user = await requireAuth();
  if (!user) return;

  document.getElementById("user-name").textContent =
    `${user.firstName} ${user.lastName}`;
  document.getElementById("user-email").textContent = user.email;
  document.getElementById("user-role").textContent = user.role;

  const avatar = document.getElementById("user-avatar");
  if (user.avatar) avatar.src = user.avatar;

  if (user.role === "admin") {
    document.getElementById("admin-link").hidden = false;
  }
})();

document.getElementById("logout-btn").addEventListener("click", logout);