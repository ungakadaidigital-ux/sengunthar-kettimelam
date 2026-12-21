'use client';

import type { CSSProperties, ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { shouldHideBottomNav } from '@/lib/bottom-nav-rules';

type Props = {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
};

export function AppMain({ children, style, className }: Props) {
  const pathname = usePathname();
  const showBar = !shouldHideBottomNav(pathname);
  const classes = [className, showBar ? 'has-mobile-bottom-nav' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <main className={classes} style={style}>
      {children}
    </main>
  );
}

export function AppFooter({ children, style, className }: Props) {
  const pathname = usePathname();
  const showBar = !shouldHideBottomNav(pathname);
  const classes = [className, showBar ? 'has-mobile-bottom-nav' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <footer className={classes} style={style}>
      {children}
    </footer>
  );
}
