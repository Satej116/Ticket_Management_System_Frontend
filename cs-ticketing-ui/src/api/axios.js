import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:7187/api",
  headers: { "Content-Type": "application/json" },
});

// attach token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, (err) => Promise.reject(err));

// optional: global response handling
api.interceptors.response.use((res) => res, (error) => {
  // you can handle 401 globally here (e.g., clear storage)
  return Promise.reject(error);
});

export default api;
