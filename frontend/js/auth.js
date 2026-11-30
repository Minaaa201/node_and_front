import { apiRequest, tokenStore } from "./api.js";

export async function register(payload) {
  const data = await apiRequest("/user/registration", {
    method: "POST",
    body: payload,
  });
  tokenStore.set(data.token);
  return data.user;
}

export async function login(email, password) {
  const data = await apiRequest("/user/login", {
    method: "POST",
    body: { email, password },
  });
  tokenStore.set(data.token);
  return data.user;
}

export async function getMe() {
  return apiRequest("/user/me", { auth: true });
}

export function logout() {
  tokenStore.clear();
  window.location.href = "index.html";
}

/** Редирект, если не авторизован */
export async function requireAuth() {
  if (!tokenStore.get()) {
    window.location.href = "index.html";
    return null;
  }
  try {
    return await getMe();
  } catch {
    tokenStore.clear();
    window.location.href = "index.html";
    return null;
  }
}