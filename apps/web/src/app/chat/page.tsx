'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

interface ChatContact {
  userId: string;
  fullName: string;
  photo: string | null;
}

export default function ChatInboxPage() {
  const [contacts, setContacts] = useState<ChatContact[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.get<ChatContact[]>('/chat/contacts')
      .then(res => setContacts(res))
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading chats...</p>;

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 24px' }}>
      <h1 className="page-title">My Messages</h1>
      
      {contacts.length === 0 ? (
        <div className="sg-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>No accepted interests yet. Once someone accepts your interest, you can chat with them here.</p>
          <Link href="/interests" className="sg-btn sg-btn--primary" style={{ marginTop: '16px' }}>View Interests</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {contacts.map(contact => (
            <Link key={contact.userId} href={`/chat/${contact.userId}`} style={{ textDecoration: 'none' }}>
              <div className="sg-card" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', transition: 'background 0.2s' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#F0EBE8', overflow: 'hidden' }}>
                  {contact.photo ? <img src={contact.photo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#C9B8AE' }}>👤</span>}
                </div>
                <div>
                  <h3 style={{ margin: 0, color: 'var(--text)', fontSize: '16px' }}>{contact.fullName}</h3>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '13px' }}>Tap to chat</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
