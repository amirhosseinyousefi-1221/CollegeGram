import axios, { AxiosError } from "axios";
import type { AxiosRequestConfig, AxiosResponse } from "axios";
import { API_URL } from "@/Config/API_URL";
import { toast } from "sonner";
import type { InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/Stores/AuthStore";

export const myAxios = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

myAxios.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

let isRefreshing = false;
let failedQueue: {
  resolve: (value?: AxiosResponse<any>) => void;
  reject: (error: any) => void;
  config: AxiosRequestConfig;
}[] = [];

const processQueue = (
  error: AxiosError | null,
  token: string | null = null
) => {
  failedQueue.forEach(({ resolve, reject, config }) => {
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
      myAxios(config).then(resolve).catch(reject);
    } else {
      reject(error);
    }
  });
  failedQueue = [];
};

myAxios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject, config: originalRequest });
        });
      }

      isRefreshing = true;

      try {
        const res = await axios.post(`${API_URL}/refresh`, null, {
          withCredentials: true,
        });

        const newAccessToken = res.data.accessToken;
        localStorage.setItem("accessToken", newAccessToken);
        myAxios.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${newAccessToken}`;

        processQueue(null, newAccessToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return myAxios(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError as AxiosError, null);

        toast.error("لطفا مجددا وارد شوید.", {
          style: {
            backgroundColor: "#F44336",
            color: "white",
          },
        });

        useAuthStore.getState().logout();
        window.location.replace("/"); // Force redirect to login

        return Promise.reject(refreshError);
      }
    }

    const message = error.response?.data?.message || "Unexpected error";
    return Promise.reject(new Error(message));
  }
);
