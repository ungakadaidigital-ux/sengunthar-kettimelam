import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function Input({
  label,
  error,
  hint,
  className,
  style,
  id,
  ...props
}: InputProps) {
  const generatedId = React.useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  const {
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
    ...inputProps
  } = props;

  const describedBy =
    [
      ariaDescribedBy,
      hint ? hintId : null,
      error ? errorId : null,
    ]
      .filter(Boolean)
      .join(' ') || undefined;

  const inputClassName = [
    'sg-input',
    error ? 'sg-input--error' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="sg-input-wrapper" style={style}>
      {label && (
        <label className="sg-input-label" htmlFor={inputId}>
          {label}
        </label>
      )}

      <input
        {...inputProps}
        id={inputId}
        className={inputClassName}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={describedBy}
      />

      {hint && (
        <span id={hintId} className="sg-input-hint">
          {hint}
        </span>
      )}

      {error && (
        <span id={errorId} className="sg-input-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
