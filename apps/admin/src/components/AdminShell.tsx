'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { useAuth } from '@/lib/auth-context';

const NAV = [
  { href: '/', label: 'Dashboard' },
  { href: '/verifications', label: 'Verifications' },
  { href: '/reports', label: 'Reports' },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const { isAuthenticated, admin, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const isLoginPage = pathname === '/login';

  useEffect(() => {
    if (!isLoading && !isAuthenticated && !isLoginPage) {
      const next = encodeURIComponent(pathname + window.location.search);
      router.replace(`/login?next=${next}`);
    }
  }, [isLoading, isAuthenticated, isLoginPage, pathname, router]);

  if (isLoginPage) {
    return <main className="min-h-screen">{children}</main>;
  }

  async function handleLogout() {
    await logout();
    router.push('/login');
    router.refresh();
  }

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-primary text-white p-6 flex flex-col">
        <h2 className="text-xl font-bold mb-8">Kettimelam Admin</h2>
        <nav className="flex flex-col gap-2 flex-grow">
          {NAV.map(item => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded transition ${
                  active ? 'bg-white/20 font-medium' : 'hover:bg-white/10'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button
          onClick={handleLogout}
          className="mt-auto px-4 py-2 bg-white/10 hover:bg-white/20 rounded"
        >
          Log out
        </button>
      </aside>
      <main className="flex-1 bg-gray-50">{children}</main>
    </div>
  );
}
