import { create } from "zustand";

interface Username {
  username: string;
  setUsername: (state: string) => void;
}

export const useMeStore = create<Username>((set) => ({
  username: "",
  setUsername: (state) => set({ username: state }),
}));
