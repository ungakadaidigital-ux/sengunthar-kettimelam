'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/use-auth';
import { NotificationBell } from '@/components/NotificationBell';
import styles from './nav.module.css';

const PUBLIC_LINKS = [
  { href: '/', label: 'முகப்பு' },
  { href: '/matches', label: 'மணமகன் / மணமகள் தேடல்' },
];

const AUTH_LINKS = [
  { href: '/', label: 'முகப்பு' },
  { href: '/matches', label: 'தேடல்' },
  { href: '/interests', label: 'விருப்பங்கள்' },
  { href: '/chat', label: 'செய்திகள்' },
  { href: '/profile', label: 'Profile' },
];

export function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { isReady, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  function handleLogout() {
    logout();
    setIsOpen(false);
    router.replace('/');
  }

  const links = isAuthenticated ? AUTH_LINKS : PUBLIC_LINKS;

  return (
    <div className={styles.mobileNavContainer}>
      <button
        type="button"
        className={styles.hamburgerBtn}
        aria-label="மெனு"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? '✕' : '☰'}
      </button>

      {isOpen && isReady && (
        <div
          id="mobile-nav-menu"
          className={styles.mobileDropdown}
          role="menu"
        >
          {links.map((link) => (
            <Link
              key={`${link.href}:${link.label}`}
              href={link.href}
              role="menuitem"
              aria-current={pathname === link.href ? 'page' : undefined}
              className={`${styles.mobileLink} ${
                pathname === link.href ? styles.mobileLinkActive : ''
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          {isAuthenticated ? (
            <>
              <div className={styles.mobileBell}>
                <NotificationBell />
              </div>
              <button
                type="button"
                role="menuitem"
                className={styles.mobileLogout}
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                role="menuitem"
                aria-current={pathname === '/login' ? 'page' : undefined}
                className={`${styles.mobileLink} ${
                  pathname === '/login' ? styles.mobileLinkActive : ''
                }`}
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
              <Link
                href="/register"
                role="menuitem"
                className={styles.mobileBtnGold}
                onClick={() => setIsOpen(false)}
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}
