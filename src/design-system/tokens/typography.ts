export const typography = {
  fontFamily: {
    primary: ['Inter', 'system-ui', 'sans-serif'],
    display: ['Playfair Display', 'Inter', 'serif'],
  },
  fontSize: {
    xs: ['0.625rem', { lineHeight: '0.875rem' }],
    sm: ['0.75rem', { lineHeight: '1rem' }],
    base: ['0.84375rem', { lineHeight: '1.25rem' }],
    md: ['0.90625rem', { lineHeight: '1.375rem' }],
    lg: ['0.96875rem', { lineHeight: '1.5rem' }],
    xl: ['1rem', { lineHeight: '1.5rem' }],
    '2xl': ['1.25rem', { lineHeight: '1.75rem' }],
    '3xl': ['2.125rem', { lineHeight: '2.5rem' }],
    '4xl': ['2.375rem', { lineHeight: '2.75rem' }],
    '5xl': ['2.75rem', { lineHeight: '3.25rem' }],
    '6xl': ['3.5rem', { lineHeight: '4rem' }],
    '7xl': ['4.25rem', { lineHeight: '4.75rem' }],
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  lineHeight: {
    none: '1',
    tight: '1.06',
    snug: '1.1',
    normal: '1.5',
    relaxed: '1.7',
  },
  letterSpacing: {
    normal: '0',
    wide: '0.05em',
    wider: '0.1em',
    widest: '0.14em',
  },
} as const;

export type Typography = typeof typography;
