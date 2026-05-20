import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

const variants = {
  eyebrow: 'text-xs font-semibold uppercase tracking-widest text-primary-500',
  hero: 'font-display text-6xl font-bold leading-tight text-text md:text-7xl',
  pageTitle: 'font-display text-5xl font-bold leading-snug text-text md:text-6xl',
  sectionTitle: 'font-display text-4xl font-bold leading-snug text-text md:text-5xl',
  cardTitle: 'text-md font-semibold text-text',
  body: 'text-lg leading-relaxed text-text-subtle',
  bodySm: 'text-base leading-relaxed text-text-muted',
  caption: 'text-sm leading-normal text-text-faint',
} as const;

type TextProps<T extends ElementType> = {
  as?: T;
  variant?: keyof typeof variants;
  children: ReactNode;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, 'className'>;

export function Text<T extends ElementType = 'p'>({
  as,
  variant = 'body',
  className,
  children,
  ...props
}: TextProps<T>) {
  const Component = as ?? 'p';

  return (
    <Component className={cn(variants[variant], className)} {...props}>
      {children}
    </Component>
  );
}
