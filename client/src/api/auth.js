import axios from "axios";
import { useAuthStore } from "../stores/authStore";
const API_ORIGIN = import.meta.env.VITE_API_URL;
import { api } from "./axios";

const refreshClient = axios.create({
  baseURL: `${API_ORIGIN}`,
  withCredentials: true,
});

export const refreshSession = async () => {
  const res = await refreshClient.post("/auth/refresh");
  const { user, accessToken } = res.data;

  useAuthStore.getState().setAuth({ user, accessToken });
  return accessToken;
}

export const logout = async () => {
  try {
    await api.post("/auth/logout");
  } catch (err) {
    console.error("Logout failed:", err);
  } finally {
    useAuthStore.getState().clearAuth();
  }
}
