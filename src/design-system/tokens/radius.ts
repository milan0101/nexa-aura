export const radius = {
  none: '0px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '28px',
  full: '9999px',
} as const;

export type Radius = typeof radius;
