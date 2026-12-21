import '@kettimelam/ui/styles.css';
import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { tamilFont, interFont } from '../lib/fonts';
import { MobileHeader } from '@/components/MobileHeader';
import { DesktopNav } from '@/components/DesktopNav';
import { BrandHeader } from '@/components/BrandHeader';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { AppMain, AppFooter } from '@/components/AppShell';
import { PhoneRightActions } from '@/components/PhoneRightActions';

export const metadata: Metadata = {
  title: 'செங்குந்தர் கெட்டிமேளம் — தமிழ் திருமணத் தளம்',
  description:
    'செங்குந்தர் சமூகத்திற்கான தமிழ் திருமணத் தளம். சமூக நம்பிக்கையுடன் உங்கள் வாழ்க்கைத் துணையைத் தேடுங்கள். பெண்களுக்கு அனைத்தும் இலவசம்.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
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

        <AppMain style={{ minHeight: '80vh', flex: 1 }}>{children}</AppMain>

        <AppFooter
          style={{
            background: '#1F1410',
            color: 'white',
            padding: '40px 0',
            marginTop: 'auto',
          }}
        >
          <div className="container" style={{ textAlign: 'center' }}>
            <p style={{ margin: 0, fontSize: '14px' }}>
              © {new Date().getFullYear()} செங்குந்தர் கெட்டிமேளம். அனைத்து
              உரிமைகளும் பாதுகாக்கப்பட்டவை.
            </p>
          </div>
        </AppFooter>

        <MobileBottomNav />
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
        paddingTop: 'max(10px, env(safe-area-inset-top))',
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
              width: 'clamp(44px, 12vw, 60px)',
              height: 'clamp(44px, 12vw, 60px)',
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
                fontSize: 'clamp(13px, 3.2vw, 20px)',
                fontWeight: 'bold',
                color: '#C9A227',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                lineHeight: 1.3,
              }}
            >
              செங்குந்தர் கெட்டிமேளம்
            </div>
            <div
              className="hide-on-mobile"
              style={{
                fontSize: 'clamp(10px, 2.2vw, 12px)',
                color: 'rgba(255, 255, 255, 0.78)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                lineHeight: 1.2,
                marginTop: '2px',
              }}
            >
              Sengunthar Kettimelam
            </div>
          </div>
        </Link>

        <DesktopNav />
        <MobileHeader />
        <PhoneRightActions />
      </div>
    </header>
  );
}
