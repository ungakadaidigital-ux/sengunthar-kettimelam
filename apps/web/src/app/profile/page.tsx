'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/use-auth';

export default function ProfilePage() {
  const router = useRouter();
  const { logout } = useAuth();
  const [confirmLogout, setConfirmLogout] = useState(false);

  function handleLogout() {
    logout();
    setConfirmLogout(false);
    router.replace('/');
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 24px' }}>
      <h1
        className="page-title"
        style={{
          fontSize: '28px',
          color: '#7B1E3A',
          marginBottom: '24px',
          fontWeight: 'bold',
        }}
      >
        எனது சுயவிவரம்
      </h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* Edit Profile */}
        <Link href="/profile/edit" style={{ textDecoration: 'none' }}>
          <div
            className="sg-card"
            style={{
              padding: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#fff',
              borderRadius: '12px',
              border: '1px solid #E5D9D3',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
            }}
          >
            <div>
              <h3
                style={{
                  margin: '0 0 8px 0',
                  color: '#7B1E3A',
                  fontSize: '18px',
                  fontWeight: 'bold',
                }}
              >
                சுயவிவர விவரங்களைத் திருத்து
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#6B5B52' }}>
                உங்கள் அடிப்படைத் தகவல்கள், படிப்பு மற்றும் வேலையைப்
                புதுப்பிக்கவும்.
              </p>
            </div>
            <span style={{ fontSize: '24px', color: '#C9A227' }}>→</span>
          </div>
        </Link>

        {/* Partner Preferences */}
        <Link href="/profile/preferences" style={{ textDecoration: 'none' }}>
          <div
            className="sg-card"
            style={{
              padding: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#fff',
              borderRadius: '12px',
              border: '1px solid #E5D9D3',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
            }}
          >
            <div>
              <h3
                style={{
                  margin: '0 0 8px 0',
                  color: '#7B1E3A',
                  fontSize: '18px',
                  fontWeight: 'bold',
                }}
              >
                துணை விருப்பங்கள்
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#6B5B52' }}>
                உங்களுக்கு விருப்பமான வயது, உயரம், படிப்பு மற்றும்
                இருப்பிடத்தை அமைக்கவும்.
              </p>
            </div>
            <span style={{ fontSize: '24px', color: '#C9A227' }}>→</span>
          </div>
        </Link>

        {/* ID Verification */}
        <Link href="/profile/verification" style={{ textDecoration: 'none' }}>
          <div
            className="sg-card"
            style={{
              padding: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#fff',
              borderRadius: '12px',
              border: '1px solid #E5D9D3',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
            }}
          >
            <div>
              <h3
                style={{
                  margin: '0 0 8px 0',
                  color: '#7B1E3A',
                  fontSize: '18px',
                  fontWeight: 'bold',
                }}
              >
                அரசு அடையாள சரிபார்ப்பு
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#6B5B52' }}>
                நம்பிக்கையை உருவாக்க &apos;சரிபார்க்கப்பட்டது&apos;
                (Verified) பேட்ஜைப் பெறுங்கள்.
              </p>
            </div>
            <span style={{ fontSize: '24px', color: '#C9A227' }}>→</span>
          </div>
        </Link>

        {/* Manage Photos */}
        <Link href="/photos" style={{ textDecoration: 'none' }}>
          <div
            className="sg-card"
            style={{
              padding: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#fff',
              borderRadius: '12px',
              border: '1px solid #E5D9D3',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
            }}
          >
            <div>
              <h3
                style={{
                  margin: '0 0 8px 0',
                  color: '#7B1E3A',
                  fontSize: '18px',
                  fontWeight: 'bold',
                }}
              >
                புகைப்படங்களை நிர்வகி
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#6B5B52' }}>
                உங்கள் சுயவிவரப் புகைப்படங்களைப் பதிவேற்றி நிர்வகிக்கவும்.
              </p>
            </div>
            <span style={{ fontSize: '24px', color: '#C9A227' }}>→</span>
          </div>
        </Link>

        {/* Saved Profiles */}
        <Link href="/saved" style={{ textDecoration: 'none' }}>
          <div
            className="sg-card"
            style={{
              padding: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#fff',
              borderRadius: '12px',
              border: '1px solid #E5D9D3',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
            }}
          >
            <div>
              <h3
                style={{
                  margin: '0 0 8px 0',
                  color: '#7B1E3A',
                  fontSize: '18px',
                  fontWeight: 'bold',
                }}
              >
                சேமிக்கப்பட்ட வரன்கள்
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#6B5B52' }}>
                பின்னர் பார்ப்பதற்காக நீங்கள் சேமித்த வரன்கள்.
              </p>
            </div>
            <span style={{ fontSize: '24px', color: '#C9A227' }}>→</span>
          </div>
        </Link>

        {/* Recently Viewed */}
        <Link href="/recent" style={{ textDecoration: 'none' }}>
          <div
            className="sg-card"
            style={{
              padding: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#fff',
              borderRadius: '12px',
              border: '1px solid #E5D9D3',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
            }}
          >
            <div>
              <h3
                style={{
                  margin: '0 0 8px 0',
                  color: '#7B1E3A',
                  fontSize: '18px',
                  fontWeight: 'bold',
                }}
              >
                சமீபத்தில் பார்த்தவை
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#6B5B52' }}>
                நீங்கள் சமீபத்தில் பார்த்த வரன்கள்.
              </p>
            </div>
            <span style={{ fontSize: '24px', color: '#C9A227' }}>→</span>
          </div>
        </Link>

        {/* NEW: Horoscope */}
        <Link href="/horoscope" style={{ textDecoration: 'none' }}>
          <div
            className="sg-card"
            style={{
              padding: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#fff',
              borderRadius: '12px',
              border: '1px solid #E5D9D3',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
            }}
          >
            <div>
              <h3
                style={{
                  margin: '0 0 8px 0',
                  color: '#7B1E3A',
                  fontSize: '18px',
                  fontWeight: 'bold',
                }}
              >
                ஜாதக பொருத்தம்
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#6B5B52' }}>
                ராசி மற்றும் நட்சத்திரம் வைத்து ஜாதகப் பொருத்தம் பாருங்கள்.
              </p>
            </div>
            <span style={{ fontSize: '24px', color: '#C9A227' }}>→</span>
          </div>
        </Link>

        {/* NEW: Billing */}
        <Link href="/billing" style={{ textDecoration: 'none' }}>
          <div
            className="sg-card"
            style={{
              padding: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#fff',
              borderRadius: '12px',
              border: '1px solid #E5D9D3',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
            }}
          >
            <div>
              <h3
                style={{
                  margin: '0 0 8px 0',
                  color: '#7B1E3A',
                  fontSize: '18px',
                  fontWeight: 'bold',
                }}
              >
                கட்டணம் & சந்தா
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#6B5B52' }}>
                உங்கள் திட்டம் மற்றும் சந்தா விவரங்களைப் பாருங்கள்.
              </p>
            </div>
            <span style={{ fontSize: '24px', color: '#C9A227' }}>→</span>
          </div>
        </Link>

        {/* Logout button */}
        <button
          type="button"
          onClick={() => setConfirmLogout(true)}
          style={{
            width: '100%',
            minHeight: '52px',
            padding: '16px',
            marginTop: '16px',
            background: '#fff',
            border: '1px solid #B3261E',
            color: '#B3261E',
            borderRadius: '12px',
            fontWeight: 'bold',
            fontSize: '16px',
            cursor: 'pointer',
          }}
        >
          வெளியேறு
        </button>
      </div>

      {confirmLogout && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="logout-confirm-title"
          onClick={() => setConfirmLogout(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(31, 20, 16, 0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#fff',
              borderRadius: '16px',
              padding: '24px',
              maxWidth: '360px',
              width: '100%',
              textAlign: 'center',
            }}
          >
            <h2
              id="logout-confirm-title"
              style={{
                margin: '0 0 12px 0',
                color: '#7B1E3A',
                fontSize: '20px',
              }}
            >
              வெளியேற விரும்புகிறீர்களா?
            </h2>
            <div
              style={{
                display: 'flex',
                gap: '12px',
                marginTop: '20px',
              }}
            >
              <button
                type="button"
                onClick={handleLogout}
                style={{
                  flex: 1,
                  minHeight: '44px',
                  padding: '12px',
                  background: '#B3261E',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                வெளியேறு
              </button>
              <button
                type="button"
                onClick={() => setConfirmLogout(false)}
                style={{
                  flex: 1,
                  minHeight: '44px',
                  padding: '12px',
                  background: '#F0EBE8',
                  color: '#7B1E3A',
                  border: '1px solid #7B1E3A',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                ரத்து
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
