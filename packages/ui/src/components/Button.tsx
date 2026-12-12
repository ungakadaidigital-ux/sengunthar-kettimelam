import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg'; // <-- புதிதாக சேர்க்கப்பட்டுள்ளது
}

export function Button({ 
  variant = 'primary', 
  size = 'md', // <-- Default size
  className, 
  style, 
  children, 
  ...props 
}: ButtonProps) {
  return (
    <button 
      className={`sg-btn sg-btn--${variant} sg-btn--${size} ${className || ''}`} 
      style={style} 
      {...props}
    >
      {children}
    </button>
  );
}
