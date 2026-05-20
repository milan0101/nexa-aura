export const sizes = {
  icon: {
    xs: 12,
    sm: 16,
    md: 20,
    lg: 24,
    xl: 32,
  },
  avatar: {
    sm: '32px',
    md: '36px',
    lg: '44px',
  },
  control: {
    sm: '40px',
    md: '48px',
    lg: '56px',
  },
} as const;

export type Sizes = typeof sizes;
