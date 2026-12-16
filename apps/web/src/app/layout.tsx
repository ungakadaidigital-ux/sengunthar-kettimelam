import '@kettimelam/ui/styles.css';
import type { Metadata } from 'next';
import { Noto_Sans_Tamil, Inter } from 'next/font/google';
import Link from 'next/link';
import { MobileHeader } from '@/components/MobileHeader';
import { DesktopNav } from '@/components/DesktopNav';
import { BrandHeader } from '@/components/BrandHeader';

const tamilFont = Noto_Sans_Tamil({
  subsets: ['tamil'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-tamil',
});

const interFont = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Sengunthar Kettimelam | செங்குந்தர் கெட்டிமேளம்',
  description: 'Find your perfect match within the Sengunthar community.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ta" className={`${tamilFont.variable} ${interFont.variable}`}>
      <body
        style={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          backgroundColor: '#FAF7F5',
        }}
      >
        <Header />

        <BrandHeader />

        <main style={{ minHeight: '80vh', flex: 1 }}>{children}</main>
        <footer
          style={{
            background: '#1F1410',
            color: 'white',
            padding: '40px 24px',
            textAlign: 'center',
            marginTop: 'auto',
          }}
        >
          <p style={{ margin: 0, fontSize: '14px' }}>
            © {new Date().getFullYear()} Sengunthar Kettimelam. All rights
            reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}

function Header() {
  return (
    <header
      style={{
        background: '#7B1E3A',
        padding: '10px 0',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <Link
          href="/"
          style={{
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            minWidth: 0,
          }}
        >
          <img
            src="/logo.png"
            alt="Sengunthar Kettimelam Logo"
            style={{
              width: '60px',
              height: '60px',
              objectFit: 'contain',
              flexShrink: 0,
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <h1
              style={{
                margin: 0,
                fontSize: 'clamp(14px, 3.5vw, 22px)',
                fontWeight: 'bold',
                color: '#C9A227',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              Sengunthar Kettimelam
            </h1>
          </div>
        </Link>

        <DesktopNav />
        <MobileHeader />
      </div>
    </header>
  );
}
