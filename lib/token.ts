import Cookies from "js-cookie";
import { STORAGE_KEYS } from "@/constants/storage";

const COOKIE_OPTIONS = { expires: 7, sameSite: "strict" as const };

export const saveToken = (token: string) => {
  localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token);
  Cookies.set(STORAGE_KEYS.ACCESS_TOKEN, token, COOKIE_OPTIONS);
};

export const clearToken = () => {
  localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
  Cookies.remove(STORAGE_KEYS.ACCESS_TOKEN);
};
