import { register } from "./auth.js";

const form = document.getElementById("register-form");
const errorEl = document.getElementById("error");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorEl.hidden = true;

  const fd = new FormData(form);
  const payload = {
    firstName: fd.get("firstName").trim(),
    lastName: fd.get("lastName").trim(),
    email: fd.get("email").trim(),
    password: fd.get("password"),
    avatar: fd.get("avatar")?.trim() || "",
  };

  try {
    await register(payload);
    window.location.href = "profile.html";
  } catch (err) {
    errorEl.textContent = err.message;
    errorEl.hidden = false;
  }
});