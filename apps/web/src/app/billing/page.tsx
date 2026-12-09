'use client';
import { useState } from 'react';
import { Card, CardBody, Button } from '@kettimelam/ui';
import { api } from '@/lib/api';

export default function BillingPage() {
  const [isLoading, setIsLoading] = useState(false);

  async function handleUpgrade() {
    setIsLoading(true);
    try {
      // 1. Create Order on Backend
      const order = await api.post<any>('/payments/create-order', { planId: '00000000-0000-0000-0000-000000000002' });
      
      // 2. Open Razorpay Checkout
      const options = {
        key: order.keyId,
        amount: order.amount * 100, // in paise
        currency: order.currency,
        name: 'Sengunthar Kettimelam',
        description: 'Premium Membership',
        order_id: order.orderId,
        handler: async function (response: any) {
          // 3. Verify Payment
          await api.post('/payments/verify', {
            paymentId: response.razorpay_payment_id,
            orderId: order.orderId,
          });
          alert('Premium Activated Successfully!');
        },
      };
      // @ts-ignore
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6 text-center">Upgrade to Premium</h1>
      <Card className="border-2 border-primary">
        <CardBody className="text-center">
          <h2 className="text-3xl font-bold text-primary mb-2">₹2,999 / month</h2>
          <ul className="text-left mt-6 mb-8 space-y-2">
            <li>✓ View Contact Numbers</li>
            <li>✓ Direct Chat (Coming Soon)</li>
            <li>✓ Highlighted Profile</li>
          </ul>
          <Button className="w-full" onClick={handleUpgrade} disabled={isLoading}>
            {isLoading ? 'Processing...' : 'Pay with Razorpay'}
          </Button>
        </CardBody>
      </Card>
    </div>
  );
}
