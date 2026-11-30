import { login } from "./auth.js";

const form = document.getElementById("login-form");
const errorEl = document.getElementById("error");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorEl.hidden = true;

  const fd = new FormData(form);
  const email = fd.get("email").trim();
  const password = fd.get("password");

  try {
    await login(email, password);
    window.location.href = "profile.html";
  } catch (err) {
    errorEl.textContent = err.message;
    errorEl.hidden = false;
  }
});