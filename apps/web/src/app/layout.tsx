import '@kettimelam/ui/styles.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Sengunthar Kettimelam',
  description: 'Find your perfect match within the community.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{ padding: '16px 24px', borderBottom: '1px solid #E5DDD7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <h1 style={{ color: '#7B1E3A', margin: 0, fontSize: '20px' }}>Sengunthar Kettimelam</h1>
          </Link>
          <nav style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <Link href="/matches" style={{ textDecoration: 'none', color: '#7B1E3A', fontWeight: '500' }}>Find Matches</Link>
            <Link href="/interests" style={{ textDecoration: 'none', color: '#7B1E3A', fontWeight: '500' }}>Interests</Link>
            <Link href="/horoscope" style={{ textDecoration: 'none', color: '#7B1E3A', fontWeight: '500' }}>Porutham</Link>
            <Link href="/photos" style={{ textDecoration: 'none', color: '#7B1E3A', fontWeight: '500' }}>Photos</Link>
            <Link href="/billing" style={{ textDecoration: 'none', background: '#C9A227', color: 'white', padding: '6px 12px', borderRadius: '4px' }}>Upgrade</Link>
            <Link href="/profile" style={{ textDecoration: 'none', color: '#7B1E3A', fontWeight: 'bold' }}>Profile</Link>
          </nav>
        </header>
        <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
