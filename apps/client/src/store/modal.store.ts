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
  groupChatTelegramOpen: boolean;
  chatTelegramOpen: boolean;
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
  groupChatTelegramOpen: false,
  chatTelegramOpen: false,
  setOpen: (payload) => set((state) => ({ ...state, ...payload })),
}));
