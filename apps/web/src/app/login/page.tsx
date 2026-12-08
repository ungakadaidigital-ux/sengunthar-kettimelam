'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardBody, Button, Input } from '@kettimelam/ui';
import { api, setApiAccessToken } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [error, setError] = useState('');

  async function handleSendOtp() {
    try {
      setError('');
      await api.post('/auth/otp/request', { phone });
      setStep('otp');
    } catch (err: any) {
      setError(err.message);
    }
  }

  async function handleVerify() {
    try {
      setError('');
      const res = await api.post<{ tokens: { accessToken: string } }>('/auth/otp/verify', { phone, otp });
      setApiAccessToken(res.tokens.accessToken);
      router.push('/profile');
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '80px auto' }}>
      <Card>
        <CardBody>
          <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>Login to Kettimelam</h2>
          {error && <p style={{ color: 'red', fontSize: '14px', textAlign: 'center' }}>{error}</p>}
          
          {step === 'phone' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <Input label="Phone Number" placeholder="+919876543210" value={phone} onChange={e => setPhone(e.target.value)} />
              <Button onClick={handleSendOtp}>Send OTP</Button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <Input label="Enter OTP" placeholder="123456" value={otp} onChange={e => setOtp(e.target.value)} />
              <Button onClick={handleVerify}>Verify & Login</Button>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
