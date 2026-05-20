export const shadows = {
  sm: '0 2px 12px 0 rgb(28 10 0 / 0.07)',
  md: '0 4px 20px 0 rgb(28 10 0 / 0.10)',
  lg: '0 8px 32px 0 rgb(28 10 0 / 0.13)',
  xl: '0 20px 60px 0 rgb(28 10 0 / 0.18)',
} as const;

export type Shadows = typeof shadows;
