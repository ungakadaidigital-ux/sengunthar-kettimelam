import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, style, ...props }: InputProps) {
  return (
    <div className="sg-input-wrapper" style={style}>
      {label && <label className="sg-input-label">{label}</label>}
      <input className={`sg-input ${className || ''}`} {...props} />
      {error && <span style={{ color: 'var(--danger)', fontSize: '12px' }}>{error}</span>}
    </div>
  );
}
