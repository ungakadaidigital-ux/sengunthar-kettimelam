import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
}

export function Button({ variant = 'primary', className, style, children, ...props }: ButtonProps) {
  return (
    <button className={`sg-btn sg-btn--${variant} ${className || ''}`} style={style} {...props}>
      {children}
    </button>
  );
}
