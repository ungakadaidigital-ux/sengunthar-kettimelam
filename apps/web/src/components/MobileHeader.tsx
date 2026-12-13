'use client';

import { useState } from 'react';
import Link from 'next/link';

export function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mobile-nav-container" style={{ display: 'block', position: 'relative' }}> {/* மொபைலில் மட்டும் தெரிய */}
      
      {/* ஹேம்பர்கர் ஐகான் */}
      <button 
        className="hamburger-btn" 
        onClick={() => setIsOpen(!isOpen)}
        style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '28px', cursor: 'pointer', padding: '0 10px' }}
      >
        {isOpen ? '✕' : '☰'}
      </button>

      {/* மெனு டிராப் டவுன் */}
      {isOpen && (
        <div 
          className="mobile-menu-dropdown" 
          style={{ 
            position: 'absolute', 
            top: '50px', 
            right: '0', 
            background: '#7B1E3A', 
            padding: '20px', 
            borderRadius: '8px', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '16px', 
            minWidth: '200px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
            border: '1px solid #C9A227',
            zIndex: 100
          }}
        >
          <Link href="/matches" style={{ color: 'white', textDecoration: 'none' }} onClick={() => setIsOpen(false)}>Find Matches</Link>
          <Link href="/interests" style={{ color: 'white', textDecoration: 'none' }} onClick={() => setIsOpen(false)}>Interests</Link>
          <Link href="/chat" style={{ color: 'white', textDecoration: 'none' }} onClick={() => setIsOpen(false)}>Messages</Link>
          <Link href="/horoscope" style={{ color: 'white', textDecoration: 'none' }} onClick={() => setIsOpen(false)}>Porutham</Link>
          <Link href="/photos" style={{ color: 'white', textDecoration: 'none' }} onClick={() => setIsOpen(false)}>Photos</Link>
          
          <hr style={{ borderColor: '#C9A227', margin: '5px 0' }} />
          
          {/* Login & Register பட்டன்கள் (புதிதாக சேர்க்கப்பட்டது) */}
          <Link href="/login" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }} onClick={() => setIsOpen(false)}>Login</Link>
          <Link href="/register" style={{ background: 'white', color: '#7B1E3A', padding: '10px', borderRadius: '4px', textAlign: 'center', fontWeight: 'bold', textDecoration: 'none' }} onClick={() => setIsOpen(false)}>
            பதிவு செய்ய
          </Link>
          
          <Link href="/billing" style={{ background: '#C9A227', color: '#7B1E3A', padding: '10px', borderRadius: '4px', textAlign: 'center', fontWeight: 'bold', textDecoration: 'none' }} onClick={() => setIsOpen(false)}>
            Go Premium
          </Link>
        </div>
      )}
    </div>
  );
}
