import axios from "axios";

const API_URL = (import.meta.env.VITE_API_URL || "https://videohub-backend-peach.vercel.app/").trim().replace(/\/$/, "");

export const API_ORIGIN = API_URL;

export const API = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 60000, // 60 seconds for video uploads
});

/* Attach auth token to every request */
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* Redirect to login on 401 */
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
