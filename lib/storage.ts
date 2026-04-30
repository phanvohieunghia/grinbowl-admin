import { STORAGE_KEYS } from "@/constants/storage";

type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

const isAvailable = typeof window !== "undefined" && window.localStorage != null;

export const storage = {
  get(key: StorageKey): string | null {
    if (!isAvailable) return null;
    return localStorage.getItem(key);
  },

  set(key: StorageKey, value: string): void {
    if (!isAvailable) return;
    localStorage.setItem(key, value);
  },

  remove(key: StorageKey): void {
    if (!isAvailable) return;
    localStorage.removeItem(key);
  },
};
