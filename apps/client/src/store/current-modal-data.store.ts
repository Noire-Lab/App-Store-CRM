import { JsonData, Prisma } from 'prisma-package';
import { create } from 'zustand';

export type Store<T> = {
  obj: T | null;
  setObj: (obj: T | null) => void;
};

export const useCurrentModalDataStore = <T>() =>
  create<Store<T>>((set) => ({
    obj: null,
    setObj: (payload) => set(() => ({ obj: payload })),
  }));

export const useClickAnalyticModalStore =
  useCurrentModalDataStore<
    Prisma.ClickAnalyticGetPayload<{ include: { app: true } }>
  >();

export const useJSONDataStore = useCurrentModalDataStore<JsonData>();
