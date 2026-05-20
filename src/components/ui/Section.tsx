import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

const variants = {
  default: 'bg-background',
  muted: 'bg-background-muted',
  brand: 'bg-primary-700 text-text-inverse',
} as const;

type SectionProps = HTMLAttributes<HTMLElement> & {
  variant?: keyof typeof variants;
  spacing?: 'sm' | 'md' | 'lg';
};

const spacing = {
  sm: 'py-14',
  md: 'py-16',
  lg: 'py-20',
} as const;

export function Section({ className, variant = 'default', spacing: size = 'lg', ...props }: SectionProps) {
  return <section className={cn(variants[variant], spacing[size], className)} {...props} />;
}
