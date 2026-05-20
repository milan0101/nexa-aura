export const motion = {
  fast: '150ms',
  normal: '220ms',
  slow: '500ms',
  slower: '650ms',
  ease: {
    standard: 'cubic-bezier(0.22, 1, 0.36, 1)',
    out: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
} as const;

export type Motion = typeof motion;
