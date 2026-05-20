export const zIndex = {
  base: '0',
  raised: '10',
  sticky: '40',
  overlay: '50',
} as const;

export type ZIndex = typeof zIndex;
