import axios, { AxiosError } from "axios";
import { toast } from "sonner";
import { STORAGE_KEYS } from "@/constants/storage";
import { EVENTS } from "@/constants/events";
import { clearToken } from "@/lib/token";
import { ErrorResponse, HttpStatus } from "@/types/api";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error: AxiosError<ErrorResponse>) => {
    const status = error.response?.status;
    const raw = error.response?.data?.message ?? "Lỗi hệ thống, vui lòng thử lại";
    const message = Array.isArray(raw) ? raw[0] : raw;

    if (status === HttpStatus.UNAUTHORIZED) {
      clearToken();
      window.dispatchEvent(new Event(EVENTS.AUTH_UNAUTHORIZED));
    } else {
      toast.error(message);
    }

    return Promise.reject({
      status_code: status ?? HttpStatus.INTERNAL_SERVER_ERROR,
      message,
    } satisfies { status_code: number; message: string });
  },
);

export { api };
