import { create } from "zustand";

export type searchState = "User" | "Post";
export interface loginSigupState {
  searchState: searchState;
  setSearchState: (state: searchState) => void;
}

export const useSearchStore = create<loginSigupState>((set) => ({
  searchState: "User",
  setSearchState: (state) => set({ searchState: state }),
}));
