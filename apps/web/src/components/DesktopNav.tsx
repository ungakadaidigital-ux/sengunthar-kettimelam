'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NotificationBell } from '@/components/NotificationBell';

export function DesktopNav() {
  const pathname = usePathname();

  // ஆக்டிவ் லிங்க்-க்கான ஸ்டைல்
  const getLinkStyle = (path: string) => ({
    color: pathname === path ? '#7B1E3A' : 'white',
    background: pathname === path ? 'white' : 'transparent',
    padding: '8px 16px',
    borderRadius: '9999px',
    textDecoration: 'none',
    fontWeight: pathname === path ? 'bold' : '500',
    transition: 'all 0.3s ease',
  });

  return (
    <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <Link href="/matches" style={getLinkStyle('/matches')}>வரன் தேட</Link>
      <Link href="/assisted-service" style={getLinkStyle('/assisted-service')}>திருமண உதவியாளர்</Link>
      <Link href="/swipe" style={getLinkStyle('/swipe')}>AI ஸ்வைப்</Link>
      <Link href="/interests" style={getLinkStyle('/interests')}>விருப்பங்கள்</Link>
      <Link href="/chat" style={getLinkStyle('/chat')}>செய்திகள்</Link>
      <Link href="/horoscope" style={getLinkStyle('/horoscope')}>பொருத்தம்</Link>
      
      <NotificationBell />

      <Link href="/login" style={{ ...getLinkStyle('/login'), marginLeft: '10px' }}>உள்நுழை</Link>
      
      {/* பதிவு செய்ய - இது எப்போதும் வண்ணமயமாக இருக்கும் */}
      <Link 
        href="/register" 
        style={{ 
          background: '#C9A227', 
          color: '#7B1E3A', 
          padding: '10px 24px', 
          borderRadius: '9999px',
          fontWeight: 'bold', 
          textDecoration: 'none' 
        }}
      >
        பதிவு செய்ய
      </Link>
    </nav>
  );
}
