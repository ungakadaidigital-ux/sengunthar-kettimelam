'use client';

import { useState } from 'react';
import Script from 'next/script';
import { api } from '@/lib/api';

const PREMIUM_PLAN_ID = '00000000-0000-0000-0000-000000000002'; // Seed Plan ID

export default function BillingPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  async function handleUpgrade() {
    if (!scriptLoaded || typeof window === 'undefined' || !(window as any).Razorpay) {
      alert('Payment gateway is loading. Please wait or refresh.');
      return;
    }

    setIsLoading(true);
    try {
      const order = await api.post<any>('/payments/create-order', { planId: PREMIUM_PLAN_ID });
      
      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'Sengunthar Kettimelam',
        description: 'Premium Membership',
        order_id: order.orderId,
        handler: async function (response: any) {
          try {
            await api.post('/payments/verify', {
              paymentId: response.razorpay_payment_id,
              orderId: order.orderId,
              signature: response.razorpay_signature,
            });
            alert('Premium Activated Successfully!');
            window.location.href = '/matches';
          } catch (err: any) {
            alert(err.message || 'Verification failed');
          }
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

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 24px' }}>
      <Script 
        src="https://checkout.razorpay.com/v1/checkout.js" 
        onLoad={() => setScriptLoaded(true)} 
      />

      <h1 className="page-title">Upgrade to Premium</h1>
      
      <div className="sg-card" style={{ border: '2px solid var(--primary)' }}>
        <div className="sg-card-body" style={{ padding: '40px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '28px', color: 'var(--primary)', margin: '0 0 8px 0' }}>Premium Plan</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Unlock all features and contact details</p>
          
          <div style={{ fontSize: '48px', fontWeight: 'bold', color: 'var(--text)', marginBottom: '24px' }}>
            ₹2,999 <span style={{ fontSize: '18px', color: 'var(--text-muted)', fontWeight: 'normal' }}>/ month</span>
          </div>

          <ul style={{ textAlign: 'left', margin: '0 auto 32px auto', maxWidth: '300px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li style={{ display: 'flex', gap: '8px' }}>✅ View Contact Numbers</li>
            <li style={{ display: 'flex', gap: '8px' }}>✅ Unlimited Interests</li>
            <li style={{ display: 'flex', gap: '8px' }}>✅ Highlighted Profile</li>
            <li style={{ display: 'flex', gap: '8px' }}>✅ Priority Support</li>
          </ul>

          <button 
            className="sg-btn sg-btn--primary" 
            style={{ width: '100%', padding: '16px', fontSize: '18px' }} 
            onClick={handleUpgrade}
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : 'Pay with Razorpay'}
          </button>
        </div>
      </div>
    </div>
  );
}
