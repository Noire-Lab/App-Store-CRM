import { create } from 'zustand';

export type ModalStore = {
  changeNameOpen: boolean;
  changePasswordOpen: boolean;
  addAccountOpen: boolean;
  addJsonDataOpen: boolean;
  editJsonDataOpen: boolean;
  clickInfoOpen: boolean;
  newUserOpen: boolean;
  pushOpen: boolean;
  setOpen: (obj: Partial<Omit<ModalStore, 'setOpen'>>) => void;
};

export const useModalStore = create<ModalStore>((set) => ({
  clickInfoOpen: false,
  changeNameOpen: false,
  changePasswordOpen: false,
  addAccountOpen: false,
  addJsonDataOpen: false,
  editJsonDataOpen: false,
  newUserOpen: false,
  pushOpen: false,
  setOpen: (payload) => set((state) => ({ ...state, ...payload })),
}));
