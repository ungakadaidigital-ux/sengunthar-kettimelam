'use client';

import { useState, useEffect } from 'react';
import Script from 'next/script';
import { api } from '@/lib/api';

const PREMIUM_PLAN_ID = '00000000-0000-0000-0000-000000000002';

export default function BillingPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [sub, setSub] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    Promise.all([
      api.get<any>('/payments/subscription').catch(() => null),
      api.get<any>('/profiles/me').catch(() => null),
    ])
      .then(([s, p]) => {
        setSub(s);
        setProfile(p);
      })
      .catch(() => {
        setLoadError('தகவல்களை லோடு செய்ய முடியவில்லை.');
      });
  }, []);

  const isWoman = profile?.gender === 'FEMALE';
  const isPermanent = sub?.subscription?.currentPeriodEnd === null;
  const hasPaidPremium = Boolean(sub?.isPremium) && !isPermanent;
  const hasFreePermanent = isWoman || isPermanent;
  const hasAnyAccess = hasPaidPremium || hasFreePermanent;

  async function handleUpgrade() {
    if (
      !scriptLoaded ||
      typeof window === 'undefined' ||
      !(window as any).Razorpay
    ) {
      alert('பணம் செலுத்தும் நுழைவாயில் ஏற்றப்படுகிறது. சிறிது நேரம் காத்திருக்கவும்.');
      return;
    }
    setIsLoading(true);
    try {
      const order = await api.post<any>('/payments/create-order', {
        planId: PREMIUM_PLAN_ID,
      });
      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'Sengunthar Kettimelam',
        order_id: order.orderId,
        handler: async function (response: any) {
          await api.post('/payments/verify', {
            paymentId: response.razorpay_payment_id,
            orderId: order.orderId,
            signature: response.razorpay_signature,
          });
          alert('பிரீமியம் வெற்றிகரமாக செயல்படுத்தப்பட்டது!');
          window.location.reload();
        },
        theme: { color: '#7B1E3A' },
      };
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCancel() {
    if (!confirm('உங்கள் சந்தாவை ரத்து செய்ய விரும்புகிறீர்களா?')) return;
    try {
      await api.post('/payments/cancel-subscription');
      alert('சந்தா ரத்து செய்யப்பட்டது.');
      window.location.reload();
    } catch (err: any) {
      alert(err.message);
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 24px' }}>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        onLoad={() => setScriptLoaded(true)}
      />

      <h1
        className="page-title"
        style={{
          fontSize: '28px',
          color: '#7B1E3A',
          marginBottom: '24px',
          fontWeight: 'bold',
        }}
      >
        கட்டணம் & சந்தா
      </h1>

      {loadError && (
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
          {loadError}
        </div>
      )}

      {hasAnyAccess ? (
        <div
          className="sg-card"
          style={{
            border: '2px solid #7B1E3A',
            background: '#fff',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          }}
        >
          <div
            className="sg-card-body"
            style={{ padding: '40px', textAlign: 'center' }}
          >
            {hasFreePermanent ? (
              <>
                <h2
                  style={{
                    fontSize: '28px',
                    color: '#7B1E3A',
                    margin: '0 0 8px 0',
                    fontWeight: 'bold',
                  }}
                >
                  இலவச நிரந்தர பிரீமியம்
                </h2>
                <p
                  style={{
                    color: '#6B5B52',
                    marginBottom: '16px',
                    fontSize: '16px',
                    lineHeight: '1.6',
                  }}
                >
                  உங்களுக்கு அனைத்து அம்சங்களும் கட்டணமில்லாமல்
                  வழங்கப்படுகின்றன.
                </p>
                {isWoman && (
                  <p
                    style={{
                      color: '#6B4E00',
                      background: '#FFF7DC',
                      border: '1px solid #E8C96A',
                      borderRadius: '10px',
                      padding: '12px 16px',
                      fontSize: '14px',
                      margin: '0 auto',
                      maxWidth: '400px',
                    }}
                  >
                    🎉 பெண் பயனர்களுக்கு அனைத்தும் இலவசம் — எந்த
                    கட்டணமும் இல்லை.
                  </p>
                )}
              </>
            ) : (
              <>
                <h2
                  style={{
                    fontSize: '28px',
                    color: '#7B1E3A',
                    margin: '0 0 8px 0',
                    fontWeight: 'bold',
                  }}
                >
                  பிரீமியம் செயலில் உள்ளது
                </h2>
                <p
                  style={{
                    color: '#6B5B52',
                    marginBottom: '24px',
                    fontSize: '16px',
                  }}
                >
                  செல்லுபடியாகும் தேதி:{' '}
                  <strong>
                    {new Date(
                      sub.subscription.currentPeriodEnd,
                    ).toLocaleDateString()}
                  </strong>
                </p>
                <button
                  onClick={handleCancel}
                  style={{
                    color: '#DC2626',
                    border: '1px solid #DC2626',
                    padding: '10px 20px',
                    borderRadius: '6px',
                    background: 'transparent',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                  }}
                >
                  சந்தாவை ரத்து செய்
                </button>
              </>
            )}
          </div>
        </div>
      ) : (
        <div
          className="sg-card"
          style={{
            border: '2px solid #7B1E3A',
            background: '#fff',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          }}
        >
          <div
            className="sg-card-body"
            style={{ padding: '40px', textAlign: 'center' }}
          >
            <h2
              style={{
                fontSize: '28px',
                color: '#7B1E3A',
                margin: '0 0 8px 0',
                fontWeight: 'bold',
              }}
            >
              பிரீமியத்திற்கு மேம்படுத்து
            </h2>
            <div
              style={{
                fontSize: '48px',
                fontWeight: 'bold',
                color: '#1F1410',
                marginBottom: '24px',
              }}
            >
              ₹2,999{' '}
              <span
                style={{
                  fontSize: '18px',
                  color: '#6B5B52',
                  fontWeight: 'normal',
                }}
              >
                / மாதம்
              </span>
            </div>
            <button
              onClick={handleUpgrade}
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '16px',
                fontSize: '18px',
                background: '#7B1E3A',
                color: '#fff',
                borderRadius: '6px',
                fontWeight: 'bold',
                border: 'none',
                cursor: isLoading ? 'not-allowed' : 'pointer',
              }}
            >
              {isLoading
                ? 'செயலாக்கப்படுகிறது...'
                : 'Razorpay மூலம் பணம் செலுத்து'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
