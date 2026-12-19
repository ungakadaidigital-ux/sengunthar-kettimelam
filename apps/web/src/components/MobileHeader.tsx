'use client';

import { useEffect, useRef, useState } from 'react';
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
  { href: '/profile', label: 'சுயவிவரம்' },
];

export function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { isReady, isAuthenticated, logout } = useAuth();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen]);

  function handleLogout() {
    logout();
    setIsOpen(false);
    router.replace('/');
  }

  const links = isAuthenticated ? AUTH_LINKS : PUBLIC_LINKS;

  return (
    <div className={styles.mobileNavContainer} ref={containerRef}>
      <button
        ref={buttonRef}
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
        <div id="mobile-nav-menu" className={styles.mobileDropdown}>
          {links.map((link) => (
            <Link
              key={`${link.href}:${link.label}`}
              href={link.href}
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
                className={styles.mobileLogout}
                onClick={handleLogout}
              >
                வெளியேறு
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                aria-current={pathname === '/login' ? 'page' : undefined}
                className={`${styles.mobileLink} ${
                  pathname === '/login' ? styles.mobileLinkActive : ''
                }`}
                onClick={() => setIsOpen(false)}
              >
                உள்நுழை
              </Link>
              <Link
                href="/register"
                className={styles.mobileBtnGold}
                onClick={() => setIsOpen(false)}
              >
                பதிவு செய்
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}
