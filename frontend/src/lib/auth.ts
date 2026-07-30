const TOKEN_KEY = "access_token";
const USER_KEY = "user";
const TOKEN_MAX_AGE = 60 * 60 * 24;

function getCookie(name: string) {
  if (typeof document === "undefined") return null;

  try {
    const cookies = document.cookie.split("; ");
    for (const cookie of cookies) {
      const [key, value] = cookie.split("=");
      if (key === name && value) {
        return decodeURIComponent(value);
      }
    }
  } catch (error) {
    console.warn("Error reading cookie:", error);
  }

  return null;
}

/**
 * Menyimpan JWT ke localStorage dan cookie untuk proteksi route
 */
export function setToken(token: string) {
  if (typeof window === "undefined") return;

  localStorage.setItem(TOKEN_KEY, token);
  document.cookie = `${TOKEN_KEY}=${encodeURIComponent(token)}; path=/; max-age=${TOKEN_MAX_AGE}; SameSite=Lax`;
}

/**
 * Mengambil JWT
 */
export function getToken() {
  if (typeof window === "undefined") return null;

  const storageToken = localStorage.getItem(TOKEN_KEY);
  if (storageToken) return storageToken;

  return getCookie(TOKEN_KEY);
}

/**
 * Menghapus JWT
 */
export function removeToken() {
  if (typeof window === "undefined") return;

  localStorage.removeItem(TOKEN_KEY);
  document.cookie = `${TOKEN_KEY}=; path=/; max-age=0; SameSite=Lax`;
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