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
        
        {/* Premium Header */}
        <header style={{ 
          background: 'linear-gradient(90deg, #5E1629 0%, #7B1E3A 100%)', 
          color: 'white', 
          padding: '16px 24px', 
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          position: 'sticky',
          top: 0,
          zIndex: 50
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Link href="/" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column' }}>
              <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#C9A227', letterSpacing: '1px' }}>
                Sengunthar Kettimelam
              </h1>
              <span style={{ fontSize: '12px', color: '#FAF7F5', opacity: 0.8 }}>செங்குந்தர் கெட்டிமேளம்</span>
            </Link>
            
            <nav style={{ display: 'flex', gap: '24px', alignItems: 'center', fontSize: '15px', fontWeight: '500' }}>
              <Link href="/matches" style={{ color: 'white', textDecoration: 'none' }}>Find Matches</Link>
              <Link href="/interests" style={{ color: 'white', textDecoration: 'none' }}>Interests</Link>
              <Link href="/horoscope" style={{ color: 'white', textDecoration: 'none' }}>Porutham</Link>
              <Link href="/photos" style={{ color: 'white', textDecoration: 'none' }}>Photos</Link>
              <Link href="/billing" style={{ 
                background: '#C9A227', 
                color: '#5E1629', 
                padding: '8px 16px', 
                borderRadius: '20px', 
                fontWeight: 'bold',
                textDecoration: 'none'
              }}>
                Go Premium
              </Link>
              <Link href="/profile" style={{ 
                background: 'rgba(255,255,255,0.1)', 
                color: 'white', 
                padding: '8px 16px', 
                borderRadius: '20px', 
                textDecoration: 'none' 
              }}>
                My Profile
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content Area */}
        <main style={{ flex: 1, maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '32px 24px' }}>
          {children}
        </main>

        {/* Premium Footer */}
        <footer style={{ background: '#1F1410', color: '#6B5B52', padding: '32px 24px', textAlign: 'center', marginTop: 'auto' }}>
          <p style={{ margin: 0, fontSize: '14px' }}>© {new Date().getFullYear()} Sengunthar Kettimelam. All rights reserved.</p>
          <p style={{ margin: '8px 0 0 0', fontSize: '12px' }}>A product of UNGA KADAI DIGITAL PRIVATE LIMITED.</p>
        </footer>
      </body>
    </html>
  );
}
