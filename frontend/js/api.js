const API_URL = "http://localhost:6001/api"; 

const TOKEN_KEY = "phone_store_token";

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (t) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

/**
 * Универсальный запрос к API
 * @param {string} path - например "/user/login"
 * @param {object} options - { method, body, auth }
 */
export async function apiRequest(path, { method = "GET", body = null, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };

  if (auth) {
    const token = tokenStore.get();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  const text = await res.text();
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }

  if (!res.ok) {
    const message = (data && (data.message || data)) || `Ошибка ${res.status}`;
    throw new Error(typeof message === "string" ? message : "Ошибка запроса");
  }
  return data;
}