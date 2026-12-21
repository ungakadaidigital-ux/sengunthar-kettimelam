'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/use-auth';
import { shouldHideBottomNav } from '@/lib/bottom-nav-rules';
import styles from './nav.module.css';

type Tab = {
  href: string;
  label: string;
  icon: React.ReactNode;
  highlight?: boolean;
};

function HomeIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}

function UserPlusIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="10" cy="8" r="4" />
      <path d="M2 21a8 8 0 0 1 16 0" />
      <path d="M19 8v6M16 11h6" />
    </svg>
  );
}

function SignInIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <path d="M10 17l5-5-5-5" />
      <path d="M15 12H3" />
    </svg>
  );
}

const AUTH_TABS: Tab[] = [
  { href: '/', label: 'முகப்பு', icon: <HomeIcon /> },
  { href: '/matches', label: 'தேடல்', icon: <SearchIcon /> },
  { href: '/interests', label: 'விருப்பம்', icon: <HeartIcon /> },
  { href: '/chat', label: 'செய்திகள்', icon: <ChatIcon /> },
  { href: '/profile', label: 'சுயவிவரம்', icon: <PersonIcon /> },
];

const PUBLIC_TABS: Tab[] = [
  { href: '/', label: 'முகப்பு', icon: <HomeIcon /> },
  {
    href: '/register',
    label: 'பதிவு செய்',
    icon: <UserPlusIcon />,
    highlight: true,
  },
  { href: '/login', label: 'உள்நுழை', icon: <SignInIcon /> },
];

function isActivePath(tabHref: string, pathname: string): boolean {
  if (tabHref === '/') return pathname === '/';
  return pathname === tabHref || pathname.startsWith(`${tabHref}/`);
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const { isReady, isAuthenticated } = useAuth();

  if (shouldHideBottomNav(pathname)) return null;

  if (!isReady) {
    return (
      <nav
        className={styles.mobileBottomNav}
        aria-hidden="true"
        data-state="loading"
      />
    );
  }

  const tabs = isAuthenticated ? AUTH_TABS : PUBLIC_TABS;

  return (
    <nav className={styles.mobileBottomNav} aria-label="கீழ் மெனு">
      {tabs.map((tab) => {
        const active = isActivePath(tab.href, pathname);
        const className = [
          styles.mobileBottomNavTab,
          active ? styles.mobileBottomNavTabActive : '',
          tab.highlight ? styles.mobileBottomNavTabHighlight : '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? 'page' : undefined}
            className={className}
          >
            <span className={styles.mobileBottomNavIcon}>{tab.icon}</span>
            <span className={styles.mobileBottomNavLabel}>{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
