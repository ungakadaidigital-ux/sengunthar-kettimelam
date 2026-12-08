import React from 'react';

export function Card({ children, className, style }: { children: React.ReactNode, className?: string, style?: React.CSSProperties }) {
  return <div className={`sg-card ${className || ''}`} style={style}>{children}</div>;
}

export function CardBody({ children, className, style }: { children: React.ReactNode, className?: string, style?: React.CSSProperties }) {
  return <div className={`sg-card-body ${className || ''}`} style={style}>{children}</div>;
}
