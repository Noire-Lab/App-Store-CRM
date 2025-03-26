export const LocalStorageKeys = {
  THEME: 'theme',
  'SYSTEM-THEME': 'system-theme',
} as const;

export type LocalStorageKeysType =
  (typeof LocalStorageKeys)[keyof typeof LocalStorageKeys];
