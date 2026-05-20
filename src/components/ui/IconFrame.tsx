import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

const sizes = {
  sm: 'h-10 w-10',
  md: 'h-12 w-12',
  lg: 'h-14 w-14',
} as const;

const variants = {
  circle: 'rounded-full border border-border bg-background-muted text-primary-700',
  rounded: 'rounded-lg bg-surface-muted text-primary-700',
  inverse: 'rounded-full border border-neutral-300 text-text-inverse',
} as const;

type IconFrameProps = {
  children: ReactNode;
  size?: keyof typeof sizes;
  variant?: keyof typeof variants;
  className?: string;
};

export function IconFrame({ children, size = 'md', variant = 'rounded', className }: IconFrameProps) {
  return <span className={cn('inline-flex shrink-0 items-center justify-center', sizes[size], variants[variant], className)}>{children}</span>;
}
