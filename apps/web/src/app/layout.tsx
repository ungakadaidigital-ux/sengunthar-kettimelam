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
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '40px', height: '40px', background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#7B1E3A', fontWeight: 'bold' }}>SK</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold', color: '#C9A227' }}>Sengunthar Kettimelam</h1>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link href="/matches" className="nav-link">Find Matches</Link>
          <Link href="/interests" className="nav-link">Interests</Link>
          <Link href="/chat" className="nav-link">Messages</Link>
          <Link href="/horoscope" className="nav-link">Porutham</Link>
          <Link href="/photos" className="nav-link">Photos</Link>
          
          {/* Notification Bell */}
          <NotificationBell />

          {/* Login & Register Buttons (புதிதாக சேர்க்கப்பட்டது) */}
          <Link href="/login" className="nav-link" style={{ fontWeight: '500' }}>Login</Link>
          <Link href="/register" style={{ background: '#FFFFFF', color: '#7B1E3A', padding: '8px 16px', borderRadius: '4px', fontWeight: 'bold', textDecoration: 'none' }}>
            பதிவு செய்ய
          </Link>

          <Link href="/billing" className="nav-btn-gold">Go Premium</Link>
        </nav>

        {/* Mobile Nav (Client Component) */}
        <MobileHeader />
      </div>
    </header>
  );
}
