'use client';

import { useState, useEffect } from 'react';
import Script from 'next/script';
import { api } from '@/lib/api';

const PREMIUM_PLAN_ID = '00000000-0000-0000-0000-000000000002';

export default function BillingPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [sub, setSub] = useState<any>(null);

  useEffect(() => {
    api.get('/payments/subscription').then(res => setSub(res));
  }, []);

  async function handleUpgrade() {
    if (!scriptLoaded || typeof window === 'undefined' || !(window as any).Razorpay) {
      alert('Payment gateway is loading. Please wait.');
      return;
    }
    setIsLoading(true);
    try {
      const order = await api.post<any>('/payments/create-order', { planId: PREMIUM_PLAN_ID });
      const options = {
        key: order.keyId, amount: order.amount, currency: order.currency,
        name: 'Sengunthar Kettimelam', order_id: order.orderId,
        handler: async function (response: any) {
          await api.post('/payments/verify', {
            paymentId: response.razorpay_payment_id,
            orderId: order.orderId,
            signature: response.razorpay_signature,
          });
          alert('Premium Activated Successfully!');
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
    if (!confirm('Are you sure you want to cancel your subscription?')) return;
    try {
      await api.post('/payments/cancel-subscription');
      alert('Subscription cancelled.');
      window.location.reload();
    } catch (err: any) {
      alert(err.message);
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 24px' }}>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" onLoad={() => setScriptLoaded(true)} />
      <h1 className="page-title">Billing & Subscription</h1>

      {sub?.isPremium ? (
        <div className="sg-card" style={{ border: '2px solid var(--primary)' }}>
          <div className="sg-card-body" style={{ padding: '40px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '28px', color: 'var(--primary)', margin: '0 0 8px 0' }}>Premium Active</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
              Valid until: <strong>{new Date(sub.subscription.currentPeriodEnd).toLocaleDateString()}</strong>
            </p>
            <button className="sg-btn sg-btn--outline" style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={handleCancel}>
              Cancel Subscription
            </button>
          </div>
        </div>
      ) : (
        <div className="sg-card" style={{ border: '2px solid var(--primary)' }}>
          <div className="sg-card-body" style={{ padding: '40px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '28px', color: 'var(--primary)', margin: '0 0 8px 0' }}>Upgrade to Premium</h2>
            <div style={{ fontSize: '48px', fontWeight: 'bold', color: 'var(--text)', marginBottom: '24px' }}>
              ₹2,999 <span style={{ fontSize: '18px', color: 'var(--text-muted)' }}>/ month</span>
            </div>
            <button className="sg-btn sg-btn--primary" style={{ width: '100%', padding: '16px', fontSize: '18px' }} onClick={handleUpgrade} disabled={isLoading}>
              {isLoading ? 'Processing...' : 'Pay with Razorpay'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
