import axios from "axios";

const apiBase = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:3000";

const api = axios.create({
  baseURL: `${apiBase}/api`,
});

export default api;