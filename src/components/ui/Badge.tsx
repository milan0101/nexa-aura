import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

const variants = {
  default: 'border border-border bg-surface-muted text-primary-700',
  inverse: 'border border-neutral-0 text-text-inverse',
  solid: 'bg-primary-700 text-text-inverse',
} as const;

export function Badge({ className, variant = 'default', ...props }: HTMLAttributes<HTMLSpanElement> & { variant?: keyof typeof variants }) {
  return (
    <span
      className={cn('inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest', variants[variant], className)}
      {...props}
    />
  );
}
