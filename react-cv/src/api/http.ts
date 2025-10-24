import axios from "axios";

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // <-- tu backend
  headers: { "Content-Type": "application/json" },
});

http.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

http.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("HTTP Error:", err?.response || err?.message);
    return Promise.reject(err);
  }
);
