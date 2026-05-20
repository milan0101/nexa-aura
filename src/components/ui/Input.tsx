import { forwardRef } from 'react';
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  icon?: ReactNode;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, icon, ...props }, ref) => (
  <div className="relative">
    {icon ? <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-faint">{icon}</span> : null}
    <input
      ref={ref}
      className={cn(
        'focus-ring h-12 w-full rounded-md border border-border bg-surface px-4 text-base text-text outline-none transition-colors duration-normal placeholder:text-text-faint focus:border-primary-700',
        icon && 'pl-10',
        className,
      )}
      {...props}
    />
  </div>
));

Input.displayName = 'Input';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement> & { icon?: ReactNode }>(
  ({ className, icon, ...props }, ref) => (
    <div className="relative">
      {icon ? <span className="pointer-events-none absolute left-3 top-4 text-text-faint">{icon}</span> : null}
      <textarea
        ref={ref}
        className={cn(
          'focus-ring min-h-30 w-full resize-none rounded-md border border-border bg-surface px-4 py-3 text-base text-text outline-none transition-colors duration-normal placeholder:text-text-faint focus:border-primary-700',
          icon && 'pl-10',
          className,
        )}
        {...props}
      />
    </div>
  ),
);

Textarea.displayName = 'Textarea';
