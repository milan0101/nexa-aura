import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

const variants = {
  primary: 'bg-brand text-text-inverse shadow-sm hover:bg-brand-dark',
  accent: 'bg-brand text-text-inverse shadow-sm hover:bg-brand-dark',
  outline: 'border border-border-strong bg-surface text-text hover:bg-surface-muted',
  ghost: 'border border-neutral-0 text-text-inverse hover:bg-neutral-0/10',
  subtle: 'bg-surface-muted text-primary-700 hover:bg-primary-100',
} as const;

const sizes = {
  sm: 'h-10 px-4 text-base rounded-md gap-2',
  md: 'h-12 px-5 text-md rounded-md gap-2',
  lg: 'h-14 px-7 text-lg rounded-md gap-2',
} as const;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  to: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

const buttonClass = ({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
}) =>
  cn(
    'focus-ring inline-flex shrink-0 items-center justify-center font-semibold transition-all duration-normal ease-standard disabled:pointer-events-none disabled:opacity-visible',
    variants[variant],
    sizes[size],
    className,
  );

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, leftIcon, rightIcon, children, type = 'button', ...props }, ref) => (
    <button ref={ref} type={type} className={buttonClass({ variant, size, className })} {...props}>
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  ),
);

Button.displayName = 'Button';

export function ButtonLink({ className, variant, size, leftIcon, rightIcon, children, to, ...props }: ButtonLinkProps) {
  return (
    <Link to={to} className={buttonClass({ variant, size, className })} {...props}>
      {leftIcon}
      {children}
      {rightIcon}
    </Link>
  );
}
