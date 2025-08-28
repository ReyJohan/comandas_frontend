// src/services/apiclient.js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,  // p.ej. http://127.0.0.1:8000
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
  // withCredentials: true, // <-- activa si tu backend usa cookies de sesión
});

// Adjunta token si lo guardas en localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Manejo de respuestas/errores útil (opcional)
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      // p.ej. limpiar sesión / redirigir
      // localStorage.removeItem("token");
      // window.location.href = "/";
    }
    return Promise.reject(err);
  }
);

export default api;
