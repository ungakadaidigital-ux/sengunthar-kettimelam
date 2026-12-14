import React from 'react';

export type CardVariant = 'default' | 'elevated' | 'outlined';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  variant?: CardVariant;
  interactive?: boolean;
}

export function Card({
  children,
  className,
  style,
  variant = 'default',
  interactive = false,
}: CardProps) {
  const classes = [
    'sg-card',
    `sg-card--${variant}`,
    interactive ? 'sg-card--interactive' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} style={style}>
      {children}
    </div>
  );
}

export interface CardBodyProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function CardBody({ children, className, style }: CardBodyProps) {
  const classes = ['sg-card-body', className ?? '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} style={style}>
      {children}
    </div>
  );
}
