const TOKEN_KEY = "access_token";
const USER_KEY = "user";

/**
 * Menyimpan JWT ke localStorage
 */
export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

/**
 * Mengambil JWT
 */
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Menghapus JWT
 */
export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}

/**
 * Menyimpan data user
 */
export function setUser(user: unknown) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

/**
 * Mengambil data user
 */
export function getUser() {
  const data = localStorage.getItem(USER_KEY);

  if (!data) return null;

  return JSON.parse(data);
}

/**
 * Menghapus data user
 */
export function removeUser() {
  localStorage.removeItem(USER_KEY);
}

/**
 * Logout
 */
export function logout() {
  removeToken();
  removeUser();
}