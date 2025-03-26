export const ThemeValues = {
  DARK: 'dark',
  LIGHT: 'light',
} as const;

export type ThemeType = (typeof ThemeValues)[keyof typeof ThemeValues];
