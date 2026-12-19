import '@kettimelam/ui/styles.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { tamilFont, interFont } from '../lib/fonts';
import { MobileHeader } from '@/components/MobileHeader';
import { DesktopNav } from '@/components/DesktopNav';
import { BrandHeader } from '@/components/BrandHeader';

export const metadata: Metadata = {
  title: 'செங்குந்தர் கெட்டிமேளம் — தமிழ் திருமணத் தளம்',
  description:
    'செங்குந்தர் சமூகத்திற்கான தமிழ் திருமணத் தளம். சமூக நம்பிக்கையுடன் உங்கள் வாழ்க்கைத் துணையைத் தேடுங்கள். பெண்களுக்கு அனைத்தும் இலவசம்.',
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
            © {new Date().getFullYear()} செங்குந்தர் கெட்டிமேளம். அனைத்து
            உரிமைகளும் பாதுகாக்கப்பட்டவை.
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
            alt="செங்குந்தர் கெட்டிமேளம் லோகோ"
            style={{
              width: '60px',
              height: '60px',
              objectFit: 'contain',
              flexShrink: 0,
            }}
          />
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              minWidth: 0,
            }}
          >
            <div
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
            </div>
          </div>
        </Link>

        <DesktopNav />
        <MobileHeader />
      </div>
    </header>
  );
}
