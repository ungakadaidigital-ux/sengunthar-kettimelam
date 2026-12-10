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
            {/* Logo & Branding */}
            <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '45px', height: '45px', background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7B1E3A', fontWeight: 'bold', fontSize: '20px' }}>
                {/* உங்கள் லோகோ படத்தை இங்கே இணைக்கவும்: <img src="/kettimelam-logo.png" alt="Logo" style={{ width: '100%', borderRadius: '50%' }} /> */}
                SK
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 'bold', color: '#C9A227', letterSpacing: '1px' }}>
                  Sengunthar Kettimelam
                </h1>
                <span style={{ fontSize: '12px', color: '#FAF7F5', opacity: 0.9 }}>அன்புடை நெஞ்சம் கலந்திடும் தளம்</span>
              </div>
            </Link>
            
            <nav style={{ display: 'flex', gap: '20px', alignItems: 'center', fontSize: '15px', fontWeight: '500' }}>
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
                textDecoration: 'none',
                marginLeft: '10px'
              }}>
                Go Premium
              </Link>
            </nav>
          </div>
        </header>

        <main style={{ flex: 1, maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '32px 24px' }}>
          {children}
        </main>

        {/* Footer with Cross-Link */}
        <footer style={{ background: '#1F1410', color: '#FAF7F5', padding: '40px 24px', textAlign: 'center', marginTop: 'auto' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ color: '#C9A227', margin: 0 }}>அன்புடை நெஞ்சம் கலந்திடும் தளம்</h3>
            <p style={{ margin: 0, fontSize: '14px', color: '#E5DDD7' }}>
              உங்கள் வாழ்க்கைத் துணையை இங்கே கண்டறியுங்கள்.
            </p>
            <div style={{ borderTop: '1px solid #333', paddingTop: '16px', marginTop: '16px', fontSize: '14px' }}>
              <p style={{ margin: 0 }}>
                வேலைவாய்ப்பு தேடுகிறீர்களா?{' '}
                <a href="https://sengunthar-jobs.vercel.app" target="_blank" rel="noreferrer" style={{ color: '#C9A227', textDecoration: 'underline', fontWeight: 'bold' }}>
                  செங்குந்தர் Jobs-ஐ பாருங்கள்
                </a>
              </p>
              <p style={{ margin: '8px 0 0 0', fontSize: '12px', color: '#6B5B52' }}>
                © {new Date().getFullYear()} Sengunthar Kettimelam. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
