import axios from "axios";
import { useAuth } from "../stores/auth";
import { useCounts } from "../stores/counts";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

let refreshing = null;

// Refresh token chỉ dùng được một lần nên mọi request phải chờ chung một lượt
export function refreshSession() {
  refreshing ??= navigator.locks
    .request("refresh-token", async () => {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/refresh`,
        null,
        { withCredentials: true },
      );
      useAuth.getState().setSession(data);
      return data.accessToken;
    })
    .catch((err) => {
      useAuth.getState().clear();
      throw err;
    })
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

api.interceptors.request.use((config) => {
  const token = useAuth.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => {
    const { method, url } = res.config;
    if (
      method !== "get" &&
      /^\/(cart|wishlist|orders|notifications)/.test(url)
    ) {
      useCounts.getState().bump();
    }
    return res;
  },
  async (error) => {
    const { config, response } = error;
    if (
      response?.status !== 401 ||
      config._retried ||
      config.url.startsWith("/auth/")
    ) {
      throw error;
    }
    config._retried = true;
    await refreshSession();
    return api(config);
  },
);

export const errorMessage = (err) =>
  err.response?.data?.message ?? "Không kết nối được máy chủ";
