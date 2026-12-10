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
      router.push('/profile'); // Redirect to profile creation
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <div style={{ background: 'white', padding: '40px', borderRadius: '16px', boxShadow: '0 8px 24px rgba(0,0,0,0.08)', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ textAlign: 'center', color: '#7B1E3A', marginBottom: '8px', fontSize: '24px' }}>Create an Account</h2>
        <p style={{ textAlign: 'center', color: '#6B5B52', fontSize: '14px', marginBottom: '24px' }}>
          உங்கள் வாழ்க்கைத் துணையை இங்கே கண்டறியுங்கள்
        </p>
        
        {error && <div style={{ background: '#FEE2E2', color: '#B3261E', padding: '10px', borderRadius: '6px', fontSize: '13px', marginBottom: '16px', textAlign: 'center' }}>{error}</div>}
        
        {step === 'phone' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#1F1410', display: 'block', marginBottom: '6px' }}>Phone Number</label>
              <input 
                type="tel" 
                placeholder="+91 98765 43210" 
                value={phone} 
                onChange={e => setPhone(e.target.value)} 
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #E5DDD7', outline: 'none', fontSize: '15px' }}
              />
            </div>
            <button 
              onClick={handleSendOtp}
              style={{ background: '#7B1E3A', color: 'white', padding: '14px', borderRadius: '8px', border: 'none', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '8px' }}
            >
              Send OTP
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#1F1410', display: 'block', marginBottom: '6px' }}>Enter 6-Digit OTP</label>
              <input 
                type="text" 
                placeholder="123456" 
                value={otp} 
                onChange={e => setOtp(e.target.value)} 
                maxLength={6}
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #E5DDD7', outline: 'none', fontSize: '20px', letterSpacing: '8px', textAlign: 'center' }}
              />
            </div>
            <button 
              onClick={handleRegister}
              style={{ background: '#7B1E3A', color: 'white', padding: '14px', borderRadius: '8px', border: 'none', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '8px' }}
            >
              Verify & Create Account
            </button>
          </div>
        )}

        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#6B5B52' }}>
          Already have an account? <Link href="/login" style={{ color: '#7B1E3A', fontWeight: 'bold', textDecoration: 'none' }}>Login</Link>
        </p>
      </div>
    </div>
  );
}
