import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

const variants = {
  default: 'border border-border bg-surface shadow-sm',
  muted: 'border border-border bg-surface-muted',
  elevated: 'border border-border bg-surface shadow-lg',
} as const;

type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: keyof typeof variants;
};

export function Card({ className, variant = 'default', ...props }: CardProps) {
  return <div className={cn('rounded-lg', variants[variant], className)} {...props} />;
}
