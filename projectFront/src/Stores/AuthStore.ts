// src/store/authStore.ts
import { create } from "zustand";

interface AuthState {
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  logout: () => {
    localStorage.removeItem("accessToken");
    window.location.href = "/login";
  },
}));
