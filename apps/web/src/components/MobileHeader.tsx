'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // ஆக்டிவ் ஸ்டைல் ஃபங்க்ஷன்
  const getLinkStyle = (path: string) => ({
    color: pathname === path ? '#7B1E3A' : 'white',
    background: pathname === path ? 'white' : 'transparent',
    padding: '8px 16px',
    borderRadius: '9999px',
    textDecoration: 'none',
    fontWeight: pathname === path ? 'bold' : '500',
    textAlign: 'center' as const,
    transition: 'all 0.3s ease',
  });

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
            gap: '12px', 
            minWidth: '220px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
            border: '1px solid #C9A227',
            zIndex: 100
          }}
        >
          <Link href="/matches" style={getLinkStyle('/matches')} onClick={() => setIsOpen(false)}>வரன் தேட</Link>
          
          {/* இங்கே onClick சேர்க்கப்பட்டுள்ளது */}
          <Link href="/assisted-service" style={getLinkStyle('/assisted-service')} onClick={() => setIsOpen(false)}>திருமண உதவியாளர்</Link>
          
          <Link href="/swipe" style={getLinkStyle('/swipe')} onClick={() => setIsOpen(false)}>AI ஸ்வைப்</Link>
          <Link href="/interests" style={getLinkStyle('/interests')} onClick={() => setIsOpen(false)}>விருப்பங்கள்</Link>
          <Link href="/chat" style={getLinkStyle('/chat')} onClick={() => setIsOpen(false)}>செய்திகள்</Link>
          <Link href="/horoscope" style={getLinkStyle('/horoscope')} onClick={() => setIsOpen(false)}>பொருத்தம்</Link>
          
          <hr style={{ borderColor: '#C9A227', margin: '5px 0' }} />
          
          <Link href="/login" style={getLinkStyle('/login')} onClick={() => setIsOpen(false)}>உள்நுழை</Link>
          
          <Link 
            href="/register" 
            style={{ 
              background: '#C9A227', 
              color: '#7B1E3A', 
              padding: '12px', 
              borderRadius: '9999px', 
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
