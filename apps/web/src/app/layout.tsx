import '@kettimelam/ui/styles.css';
import type { Metadata } from 'next';
import { Noto_Sans_Tamil, Inter } from 'next/font/google';
import Link from 'next/link';
import { MobileHeader } from '@/components/MobileHeader';
import { NotificationBell } from '@/components/NotificationBell';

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ta" className={`${tamilFont.variable} ${interFont.variable}`}>
      <body style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#FAF7F5' }}>
        <Header />
        <main style={{ minHeight: '80vh', flex: 1 }}>
          {children}
        </main>
        <footer style={{ background: '#1F1410', color: 'white', padding: '40px 24px', textAlign: 'center', marginTop: 'auto' }}>
          <p style={{ margin: 0, fontSize: '14px' }}>© {new Date().getFullYear()} Sengunthar Kettimelam. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}

function Header() {
  return (
    <header style={{ background: '#7B1E3A', padding: '16px 24px', position: 'sticky', top: 0, zIndex: 50 }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* புதிய லோகோ பொருத்தப்பட்டுள்ளது */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img src="/logo.png" alt="Logo" style={{ width: '50px', height: '50px', objectFit: 'contain' }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold', color: '#C9A227' }}>Sengunthar Kettimelam</h1>
          </div>
        </Link>

        {/* Desktop Nav - தமிழில் மாற்றப்பட்டுள்ளது */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <Link href="/matches" className="nav-link" style={{ color: 'white', textDecoration: 'none' }}>வரன் தேட</Link>
          <Link href="/interests" className="nav-link" style={{ color: 'white', textDecoration: 'none' }}>விருப்பங்கள்</Link>
          <Link href="/chat" className="nav-link" style={{ color: 'white', textDecoration: 'none' }}>செய்திகள்</Link>
          <Link href="/horoscope" className="nav-link" style={{ color: 'white', textDecoration: 'none' }}>பொருத்தம்</Link>
          
          <NotificationBell />

          <Link href="/login" className="nav-link" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>உள்நுழை</Link>
          
          {/* வட்ட வடிவில் (Rounded) பதிவு செய்ய பட்டன் */}
          <Link 
            href="/register" 
            style={{ 
              background: '#FFFFFF', 
              color: '#7B1E3A', 
              padding: '10px 24px', 
              borderRadius: '9999px', /* வட்ட வடிவம் */
              fontWeight: 'bold', 
              textDecoration: 'none' 
            }}
          >
            பதிவு செய்ய
          </Link>
        </nav>

        <MobileHeader />
      </div>
    </header>
  );
}
