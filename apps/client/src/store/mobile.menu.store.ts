import { create } from "zustand";

export type Store = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

export const useMobileMenuStore = create<Store>((set) => ({
  open: false,
  setOpen: (payload) => set((state) => ({ ...state, open: payload })),
}));
