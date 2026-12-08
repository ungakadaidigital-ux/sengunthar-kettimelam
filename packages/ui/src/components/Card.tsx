import React from 'react';

export function Card({ children, className }: { children: React.ReactNode, className?: string }) {
  return <div className={`sg-card ${className || ''}`}>{children}</div>;
}

export function CardBody({ children, className }: { children: React.ReactNode, className?: string }) {
  return <div className={`sg-card-body ${className || ''}`}>{children}</div>;
}
