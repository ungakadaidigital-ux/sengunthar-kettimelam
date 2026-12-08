import '@kettimelam/ui/styles.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sengunthar Kettimelam',
  description: 'Find your perfect match within the community.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{ padding: '16px 24px', borderBottom: '1px solid #E5DDD7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ color: '#7B1E3A', margin: 0, fontSize: '20px' }}>Sengunthar Kettimelam</h1>
          <nav style={{ display: 'flex', gap: '16px' }}>
            <a href="/login" style={{ textDecoration: 'none', color: '#7B1E3A', fontWeight: 'bold' }}>Login</a>
          </nav>
        </header>
        <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
