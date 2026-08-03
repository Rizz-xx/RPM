import axios from "axios";
import { getToken } from "@/lib/auth";

const ENV_API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

const apiBase =
  ENV_API_URL ||
  (typeof window !== "undefined"
    ? `http://${window.location.hostname}:3000`
    : "http://localhost:3000");

const api = axios.create({
  baseURL: `${apiBase}/api`,
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
