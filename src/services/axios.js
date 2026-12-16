import axios from "axios";
import { useAuthStore } from "../features/authStore";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  withCredentials: false,
});

api.interceptors.response.use(undefined, (error) => {
  const { token, logout } = useAuthStore.getState();
  if (error.response?.status === 401 &&
      token && error.config?.headers?.Authorization === `Bearer ${token}`) {
    logout();
  }
  return Promise.reject(error);
});

export default api;
