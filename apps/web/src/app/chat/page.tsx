'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

interface ChatContact {
  userId: string;
  fullName: string;
  photo: string | null;
}

const FREE_CHAT_LIMIT = 5;

export default function ChatInboxPage() {
  const [contacts, setContacts] = useState<ChatContact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [unlimited, setUnlimited] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get<any>('/profiles/me').catch(() => null),
      api.get<any>('/payments/subscription').catch(() => null),
      api.get<ChatContact[]>('/chat/contacts'),
    ])
      .then(([profile, sub, chatContacts]) => {
        setContacts(chatContacts);
        const isWoman = profile?.gender === 'FEMALE';
        const isPremium = Boolean(sub?.isPremium);
        const isPermanent = sub?.subscription?.currentPeriodEnd === null;
        setUnlimited(isWoman || isPremium || isPermanent);
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return (
      <p style={{ textAlign: 'center', marginTop: '50px', color: '#7B1E3A' }}>
        செய்திகள் லோடு செய்யப்படுகிறது...
      </p>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 24px' }}>
      <h1
        className="page-title"
        style={{ fontSize: '28px', color: '#7B1E3A', marginBottom: '24px' }}
      >
        எனது செய்திகள்
      </h1>

      {!unlimited && contacts.length > 0 && (
        <div
          style={{
            padding: '16px 20px',
            marginBottom: '24px',
            background: '#FFF7DC',
            border: '1px solid #E8C96A',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <strong style={{ color: '#6B4E00', fontSize: '15px' }}>
            இலவச திட்டம்: {FREE_CHAT_LIMIT} செயலில் உள்ள அரட்டைகள் வரம்பு
          </strong>
          <p
            style={{
              margin: 0,
              fontSize: '14px',
              color: '#6B4E00',
              lineHeight: '1.5',
            }}
          >
            கடந்த 30 நாட்களில் அதிகபட்சம் {FREE_CHAT_LIMIT} புதிய
            அரட்டைகளைத் தொடங்கலாம். வரம்பற்ற அரட்டைக்கு பிரீமியத்திற்கு
            மேம்படுத்துங்கள்.
          </p>
          <Link
            href="/billing"
            style={{
              alignSelf: 'flex-start',
              display: 'inline-block',
              padding: '10px 18px',
              background: '#7B1E3A',
              color: '#fff',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 'bold',
              fontSize: '14px',
            }}
          >
            பிரீமியத்திற்கு மேம்படுத்து
          </Link>
        </div>
      )}

      {contacts.length === 0 ? (
        <div
          className="sg-card"
          style={{
            padding: '40px',
            textAlign: 'center',
            color: '#6B5B52',
            background: '#fff',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          }}
        >
          <p style={{ fontSize: '16px', marginBottom: '20px' }}>
            இன்னும் எந்த விருப்பங்களும் ஏற்றுக்கொள்ளப்படவில்லை.
            யாராவது உங்கள் விருப்பத்தை ஏற்றுக்கொண்டால், நீங்கள் இங்கே
            அவர்களுடன் அரட்டையடிக்கலாம்.
          </p>
          <Link
            href="/interests"
            style={{
              display: 'inline-block',
              padding: '10px 20px',
              background: '#7B1E3A',
              color: '#fff',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: 'bold',
            }}
          >
            விருப்பங்களைப் பார்க்க
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {contacts.map((contact) => (
            <Link
              key={contact.userId}
              href={`/chat/${contact.userId}`}
              style={{ textDecoration: 'none' }}
            >
              <div
                className="sg-card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '16px',
                  background: '#fff',
                  borderRadius: '12px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                  border: '1px solid #E5D9D3',
                }}
              >
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: '#F0EBE8',
                    overflow: 'hidden',
                    flexShrink: 0,
                  }}
                >
                  {contact.photo ? (
                    <img
                      src={contact.photo}
                      alt={contact.fullName}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                  ) : (
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '100%',
                        color: '#C9B8AE',
                        fontSize: '24px',
                      }}
                    >
                      👤
                    </span>
                  )}
                </div>
                <div>
                  <h3
                    style={{
                      margin: 0,
                      color: '#7B1E3A',
                      fontSize: '18px',
                      fontWeight: 'bold',
                    }}
                  >
                    {contact.fullName}
                  </h3>
                  <p
                    style={{
                      margin: '4px 0 0 0',
                      color: '#6B5B52',
                      fontSize: '14px',
                    }}
                  >
                    அரட்டையடிக்க தட்டவும்
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
