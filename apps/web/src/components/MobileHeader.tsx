'use client';

import { useState } from 'react';
import Link from 'next/link';

export function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mobile-nav-container">
      <button className="hamburger-btn" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>

      {isOpen && (
        <div className="mobile-menu-dropdown">
          <Link href="/matches" onClick={() => setIsOpen(false)}>Find Matches</Link>
          <Link href="/interests" onClick={() => setIsOpen(false)}>Interests</Link>
          <Link href="/chat" onClick={() => setIsOpen(false)}>Messages</Link>
          <Link href="/horoscope" onClick={() => setIsOpen(false)}>Porutham</Link>
          <Link href="/photos" onClick={() => setIsOpen(false)}>Photos</Link>
          <Link href="/billing" className="nav-btn-gold" onClick={() => setIsOpen(false)}>Go Premium</Link>
        </div>
      )}
    </div>
  );
}
