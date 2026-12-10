'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api, setApiAccessToken } from '@/lib/api';

export default function RegisterPage() {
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

  async function handleRegister() {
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
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh', padding: '24px' }}>
      <div className="sg-card" style={{ width: '100%', maxWidth: '420px' }}>
        <div className="sg-card-body" style={{ padding: '40px' }}>
          <h2 style={{ textAlign: 'center', color: 'var(--primary)', marginBottom: '8px', fontSize: '26px' }}>Create an Account</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '14px', marginBottom: '32px' }}>உங்கள் வாழ்க்கைத் துணையை இங்கே கண்டறியுங்கள்</p>
          
          {error && <div style={{ background: '#FEE2E2', color: 'var(--danger)', padding: '12px', borderRadius: '8px', fontSize: '14px', marginBottom: '20px', textAlign: 'center' }}>{error}</div>}
          
          {step === 'phone' ? (
            <div>
              <div className="sg-form-group">
                <label className="sg-label">Phone Number</label>
                <input type="tel" className="sg-input" placeholder="+91 98765 43210" value={phone} onChange={e => setPhone(e.target.value)} />
              </div>
              <button className="sg-btn sg-btn--primary" style={{ width: '100%' }} onClick={handleSendOtp}>Send OTP</button>
            </div>
          ) : (
            <div>
              <div className="sg-form-group">
                <label className="sg-label">Enter 6-Digit OTP</label>
                <input type="text" className="sg-input" placeholder="123456" maxLength={6} value={otp} onChange={e => setOtp(e.target.value)} style={{ letterSpacing: '8px', textAlign: 'center', fontSize: '20px' }} />
              </div>
              <button className="sg-btn sg-btn--primary" style={{ width: '100%' }} onClick={handleRegister}>Verify & Create Account</button>
            </div>
          )}

          <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: 'var(--text-muted)' }}>
            Already have an account? <Link href="/login" style={{ color: 'var(--primary)', fontWeight: 'bold', textDecoration: 'none' }}>Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
