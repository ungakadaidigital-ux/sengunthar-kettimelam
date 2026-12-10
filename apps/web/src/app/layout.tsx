import '@kettimelam/ui/styles.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Sengunthar Kettimelam | செங்குந்தர் கெட்டிமேளம்',
  description: 'Find your perfect match within the Sengunthar community.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#FAF7F5' }}>
        
        {/* Header (Maroon Background) */}
        <header style={{ background: '#7B1E3A', padding: '16px 24px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', position: 'sticky', top: 0, zIndex: 50 }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            
            {/* Logo Area */}
            <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '45px', height: '45px', background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                 {/* உங்கள் லோகோவை இங்கே இணைக்கவும் */}
                 <span style={{ color: '#7B1E3A', fontWeight: 'bold' }}>SK</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 'bold', color: '#C9A227' }}>Sengunthar Kettimelam</h1>
                <span style={{ fontSize: '12px', color: 'white', opacity: 0.9 }}>செங்குந்தர் கெட்டிமேளம்</span>
              </div>
            </Link>
            
            {/* Navigation */}
            <nav style={{ display: 'flex', gap: '24px', alignItems: 'center', fontSize: '15px', fontWeight: '500' }}>
              <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>முகப்பு</Link>
              <Link href="/matches" style={{ color: 'white', textDecoration: 'none' }}>வரன்கள் தேடு</Link>
              <Link href="/success-stories" style={{ color: 'white', textDecoration: 'none' }}>வெற்றிக் கதைகள்</Link>
              
              <div style={{ display: 'flex', gap: '12px', marginLeft: '16px' }}>
                <Link href="/login" style={{ color: 'white', border: '1px solid white', padding: '8px 16px', borderRadius: '6px', textDecoration: 'none' }}>உள்நுழை / Login</Link>
                <Link href="/register" style={{ background: '#C9A227', color: '#7B1E3A', padding: '8px 16px', borderRadius: '6px', fontWeight: 'bold', textDecoration: 'none' }}>புதிய மேட்ச் / Register Free</Link>
              </div>
            </nav>
          </div>
        </header>

        <main style={{ flex: 1 }}>
          {children}
        </main>

        <footer style={{ background: '#1F1410', color: 'white', padding: '40px 24px', textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: '14px' }}>© {new Date().getFullYear()} Sengunthar Kettimelam. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
