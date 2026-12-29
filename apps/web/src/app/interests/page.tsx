'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import {
  VerifiedBadge,
  isProfileVerified,
} from '@/components/VerifiedBadge';

const FREE_INTEREST_LIMIT = 10;
const FREE_WINDOW_DAYS = 30;
const NEAR_LIMIT_THRESHOLD = 7;

interface LimitInfo {
  unlimited: boolean;
  usedCount: number;
}

export default function InterestsPage() {
  const [received, setReceived] = useState<any[]>([]);
  const [sent, setSent] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [limitInfo, setLimitInfo] = useState<LimitInfo | null>(null);
  const [error, setError] = useState('');

  const loadData = async () => {
    setError('');
    try {
      const [profile, sub, interests] = await Promise.all([
        api.get<any>('/profiles/me').catch(() => null),
        api.get<any>('/payments/subscription').catch(() => null),
        api.get<{ received: any[]; sent: any[] }>('/interests/my'),
      ]);

      setReceived(interests.received);
      setSent(interests.sent);

      const isWoman = profile?.gender === 'FEMALE';
      const isPremium = Boolean(sub?.isPremium);
      const isPermanent = sub?.subscription?.currentPeriodEnd === null;
      const unlimited = isWoman || isPremium || isPermanent;

      const since = Date.now() - FREE_WINDOW_DAYS * 24 * 60 * 60 * 1000;
      const usedCount = interests.sent.filter(
        (i: any) => new Date(i.createdAt).getTime() >= since,
      ).length;

      setLimitInfo({ unlimited, usedCount });
    } catch (err: any) {
      setError(err?.message || 'தகவல்களை லோடு செய்ய முடியவில்லை');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  async function handleRespond(
    interestId: string,
    status: 'ACCEPTED' | 'DECLINED',
  ) {
    setError('');
    try {
      await api.patch(`/interests/${interestId}`, { status });
      loadData();
    } catch (err: any) {
      setError(err?.message || 'செயல்படுத்த முடியவில்லை');
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'காத்திருக்கிறது';
      case 'ACCEPTED':
        return 'ஏற்றுக்கொள்ளப்பட்டது';
      case 'DECLINED':
        return 'நிராகரிக்கப்பட்டது';
      default:
        return status;
    }
  };

  if (isLoading) {
    return (
      <p style={{ textAlign: 'center', marginTop: '40px', color: '#7B1E3A' }}>
        தகவல்கள் லோடு செய்யப்படுகிறது...
      </p>
    );
  }

  const showLimitBanner = limitInfo && !limitInfo.unlimited;
  const limitReached =
    limitInfo !== null && limitInfo.usedCount >= FREE_INTEREST_LIMIT;
  const nearLimit =
    limitInfo !== null &&
    limitInfo.usedCount >= NEAR_LIMIT_THRESHOLD &&
    !limitReached;

  return (
    <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1
        className="page-title"
        style={{ fontSize: '28px', color: '#7B1E3A', marginBottom: '24px' }}
      >
        எனது விருப்பங்கள்
      </h1>

      {error && (
        <div
          role="alert"
          style={{
            padding: '12px 16px',
            marginBottom: '16px',
            background: '#FDE8E7',
            color: '#8F1E18',
            border: '1px solid #F3C4C0',
            borderRadius: '8px',
            fontSize: '14px',
          }}
        >
          {error}
        </div>
      )}

      {showLimitBanner && limitInfo && (
        <div
          style={{
            padding: '16px 20px',
            marginBottom: '24px',
            background: limitReached
              ? '#FDE8E7'
              : nearLimit
                ? '#FFF4E0'
                : '#FFF7DC',
            border:
              '1px solid ' +
              (limitReached
                ? '#F3C4C0'
                : nearLimit
                  ? '#F5D2A8'
                  : '#E8C96A'),
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <strong
            style={{
              color: limitReached ? '#8F1E18' : '#6B4E00',
              fontSize: '15px',
            }}
          >
            {limitReached
              ? 'இலவச விருப்ப வரம்பு முடிந்தது'
              : `இலவச திட்டம்: ${limitInfo.usedCount}/${FREE_INTEREST_LIMIT} விருப்பங்கள் பயன்படுத்தப்பட்டுள்ளன`}
          </strong>
          <p
            style={{
              margin: 0,
              fontSize: '14px',
              color: limitReached ? '#5E1629' : '#6B4E00',
              lineHeight: '1.5',
            }}
          >
            {limitReached
              ? `கடந்த ${FREE_WINDOW_DAYS} நாட்களில் ${FREE_INTEREST_LIMIT} விருப்பங்களை அனுப்பியுள்ளீர்கள். பிரீமியத்திற்கு மேம்படுத்தி வரம்பற்ற விருப்பங்களை அனுப்புங்கள்.`
              : `கடந்த ${FREE_WINDOW_DAYS} நாட்களில் இன்னும் ${FREE_INTEREST_LIMIT - limitInfo.usedCount} விருப்பங்களை அனுப்பலாம். வரம்பற்ற அனுமதிக்கு பிரீமியத்திற்கு மேம்படுத்துங்கள்.`}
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

      {/* Received Requests */}
      <h2 style={{ fontSize: '22px', color: '#7B1E3A', marginBottom: '16px' }}>
        பெறப்பட்ட விருப்பங்கள்
      </h2>
      {received.length === 0 ? (
        <div
          className="sg-card"
          style={{
            marginBottom: '40px',
            background: '#fff',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          }}
        >
          <div className="sg-card-body" style={{ padding: '24px' }}>
            நிலுவையில் உள்ள விருப்பங்கள் எதுவும் இல்லை.
          </div>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          {received.map((i) => {
            const verified = isProfileVerified(i.sender?.profile);
            return (
              <div
                key={i.id}
                className="sg-card"
                style={{
                  background: '#fff',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                }}
              >
                <div className="sg-card-body" style={{ padding: '24px' }}>
                  <h3
                    style={{
                      margin: '0 0 8px 0',
                      color: '#7B1E3A',
                      fontSize: '18px',
                    }}
                  >
                    {i.sender?.profile?.fullName || 'தெரியாதவர்'}
                    {verified ? <VerifiedBadge /> : null}
                  </h3>
                  <p
                    style={{
                      fontSize: '14px',
                      color: '#6B5B52',
                      margin: '0 0 16px 0',
                    }}
                  >
                    {i.sender?.profile?.occupation || 'தொழில் இல்லை'} |{' '}
                    {i.sender?.profile?.workLocation || 'இருப்பிடம் இல்லை'}
                  </p>

                  {i.status === 'PENDING' ? (
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button
                        onClick={() => handleRespond(i.id, 'ACCEPTED')}
                        style={{
                          flex: 1,
                          padding: '10px',
                          background: '#7B1E3A',
                          color: '#fff',
                          borderRadius: '6px',
                          fontWeight: 'bold',
                          border: 'none',
                          cursor: 'pointer',
                        }}
                      >
                        ஏற்றுக்கொள்
                      </button>
                      <button
                        onClick={() => handleRespond(i.id, 'DECLINED')}
                        style={{
                          flex: 1,
                          padding: '10px',
                          background: '#F0EBE8',
                          color: '#7B1E3A',
                          borderRadius: '6px',
                          fontWeight: 'bold',
                          border: '1px solid #7B1E3A',
                          cursor: 'pointer',
                        }}
                      >
                        நிராகரி
                      </button>
                    </div>
                  ) : (
                    <span
                      style={{
                        fontWeight: 'bold',
                        color: i.status === 'ACCEPTED' ? 'green' : 'red',
                        fontSize: '14px',
                      }}
                    >
                      {getStatusText(i.status)}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Sent Requests */}
      <h2 style={{ fontSize: '22px', color: '#7B1E3A', marginBottom: '16px' }}>
        அனுப்பப்பட்ட விருப்பங்கள்
      </h2>
      {sent.length === 0 ? (
        <div
          className="sg-card"
          style={{
            background: '#fff',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          }}
        >
          <div className="sg-card-body" style={{ padding: '24px' }}>
            நீங்கள் இன்னும் யாருக்கும் விருப்பம் தெரிவிக்கவில்லை.
          </div>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {sent.map((i) => {
            const verified = isProfileVerified(i.receiver?.profile);
            return (
              <div
                key={i.id}
                className="sg-card"
                style={{
                  background: '#fff',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                }}
              >
                <div className="sg-card-body" style={{ padding: '24px' }}>
                  <h3
                    style={{
                      margin: '0 0 8px 0',
                      color: '#7B1E3A',
                      fontSize: '18px',
                    }}
                  >
                    அனுப்பப்பட்டவர்:{' '}
                    {i.receiver?.profile?.fullName || 'பயனர்'}
                    {verified ? <VerifiedBadge /> : null}
                  </h3>
                  <span
                    style={{
                      fontWeight: 'bold',
                      color: 'var(--primary)',
                      fontSize: '14px',
                    }}
                  >
                    நிலை: {getStatusText(i.status)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
