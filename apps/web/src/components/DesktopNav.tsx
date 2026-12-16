'use client';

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

export function DesktopNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { isReady, isAuthenticated, logout } = useAuth();

  function handleLogout() {
    logout();
    router.replace('/');
  }

  if (!isReady) {
    return <nav className={styles.desktopNav} aria-hidden="true" />;
  }

  const links = isAuthenticated ? AUTH_LINKS : PUBLIC_LINKS;

  return (
    <nav className={styles.desktopNav} aria-label="முதன்மை மெனு">
      {links.map((link) => (
        <Link
          key={`${link.href}:${link.label}`}
          href={link.href}
          aria-current={pathname === link.href ? 'page' : undefined}
          className={`${styles.navLink} ${
            pathname === link.href ? styles.navLinkActive : ''
          }`}
        >
          {link.label}
        </Link>
      ))}

      {isAuthenticated ? (
        <>
          <NotificationBell />
          <button
            type="button"
            className={styles.navLogout}
            onClick={handleLogout}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link
            href="/login"
            aria-current={pathname === '/login' ? 'page' : undefined}
            className={`${styles.navLink} ${
              pathname === '/login' ? styles.navLinkActive : ''
            }`}
          >
            Login
          </Link>
          <Link href="/register" className={styles.navBtnGold}>
            Register
          </Link>
        </>
      )}
    </nav>
  );
}
