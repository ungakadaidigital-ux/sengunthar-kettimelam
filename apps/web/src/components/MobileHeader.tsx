'use client';

import { useState } from 'react';
import Link from 'next/link';

export function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mobile-nav-container" style={{ display: 'block', position: 'relative' }}>
      
      <button 
        className="hamburger-btn" 
        onClick={() => setIsOpen(!isOpen)}
        style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '28px', cursor: 'pointer', padding: '0 10px' }}
      >
        {isOpen ? '✕' : '☰'}
      </button>

      {isOpen && (
        <div 
          className="mobile-menu-dropdown" 
          style={{ 
            position: 'absolute', 
            top: '50px', 
            right: '0', 
            background: '#7B1E3A', 
            padding: '20px', 
            borderRadius: '12px', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '16px', 
            minWidth: '220px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
            border: '1px solid #C9A227',
            zIndex: 100
          }}
        >
          <Link href="/matches" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }} onClick={() => setIsOpen(false)}>வரன் தேட</Link>
          <Link href="/interests" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }} onClick={() => setIsOpen(false)}>விருப்பங்கள்</Link>
          <Link href="/chat" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }} onClick={() => setIsOpen(false)}>செய்திகள்</Link>
          <Link href="/horoscope" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }} onClick={() => setIsOpen(false)}>பொருத்தம்</Link>
          
          <hr style={{ borderColor: '#C9A227', margin: '5px 0' }} />
          
          <Link href="/login" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', textAlign: 'center' }} onClick={() => setIsOpen(false)}>உள்நுழை</Link>
          
          {/* வட்ட வடிவில் (Rounded) பதிவு செய்ய பட்டன் */}
          <Link 
            href="/register" 
            style={{ 
              background: 'white', 
              color: '#7B1E3A', 
              padding: '12px', 
              borderRadius: '9999px', /* வட்ட வடிவம் */
              textAlign: 'center', 
              fontWeight: 'bold', 
              textDecoration: 'none' 
            }} 
            onClick={() => setIsOpen(false)}
          >
            பதிவு செய்ய
          </Link>
        </div>
      )}
    </div>
  );
}
