import * as React from 'react';
import { cn } from '@/components/ui/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  optionalLabel?: string;
  error?: string;
  errorId?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, optionalLabel, error, errorId, id, required, ...props }, ref) => {
    return (
      <div className="reg-field">
        {label && (
          <label htmlFor={id} className="reg-label">
            <span>{label}</span>
            {required && (
              <span className="req" aria-hidden="true">
                *
              </span>
            )}
            {optionalLabel && <span className="opt">{optionalLabel}</span>}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          required={required}
          aria-required={required ? 'true' : undefined}
          aria-describedby={errorId}
          className={cn('reg-input', error && 'input-error', className)}
          {...props}
        />
        {errorId && (
          <span id={errorId} className="reg-field-error" role="alert">
            {error || ''}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
