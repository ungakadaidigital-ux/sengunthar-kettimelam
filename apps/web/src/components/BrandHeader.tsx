'use client';

import { usePathname } from 'next/navigation';

export function BrandHeader() {
  const pathname = usePathname();

  // முகப்புப் பக்கத்தில் (Home Page) மட்டும் இதைக் காட்ட வேண்டாம் (ஏனெனில் அங்கே ஏற்கனவே பெரிய தலைப்பு உள்ளது)
  if (pathname === '/') {
    return null;
  }

  return (
    <div style={{
      background: '#FFFFFF',
      padding: '24px 16px',
      textAlign: 'center',
      borderBottom: '2px solid #C9A227',
      marginBottom: '24px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.03)'
    }}>
      <h1 style={{
        margin: 0,
        fontSize: '28px',
        color: '#7B1E3A',
        fontWeight: 'bold',
        letterSpacing: '0.5px'
      }}>
        செங்குந்தர் கெட்டிமேளம்
      </h1>
      <p style={{
        margin: '6px 0 0 0',
        fontSize: '14px',
        color: '#6B5B52'
      }}>
        அன்புடை நெஞ்சம் கலந்திடும் தளம்
      </p>
    </div>
  );
}
