import { create } from "zustand";

export type pageState = "login" | "signup";
export interface loginSigupState {
  pageState: pageState;
  setpageState: (page: pageState) => void;
  // clearpageState: () => void;
}

export const useLoginSignupStore = create<loginSigupState>((set) => ({
  pageState: "login",
  setpageState: (page) => set({ pageState: page }),
  // clearpageState: () => set({ pageState: null }),
}));
