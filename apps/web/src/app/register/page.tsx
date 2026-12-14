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
      <div className="sg-card" style={{ width: '100%', maxWidth: '420px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <div className="sg-card-body" style={{ padding: '40px' }}>
          
          {/* இங்கே பிராண்ட் பெயர் சேர்க்கப்பட்டுள்ளது */}
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h1 style={{ color: '#7B1E3A', fontSize: '24px', fontWeight: 'bold', margin: '0 0 4px 0' }}>
              செங்குந்தர் கெட்டிமேளம்
            </h1>
            <p style={{ color: '#C9A227', fontSize: '13px', fontWeight: 'bold', margin: 0 }}>
              Sengunthar Kettimelam
            </p>
          </div>

          <h2 style={{ textAlign: 'center', color: '#7B1E3A', marginBottom: '8px', fontSize: '20px' }}>
            புதிய கணக்கை உருவாக்கு
          </h2>
          <p style={{ textAlign: 'center', color: '#6B5B52', fontSize: '14px', marginBottom: '32px' }}>
            உங்கள் வாழ்க்கைத் துணையை இங்கே கண்டறியுங்கள்
          </p>
          
          {error && <div style={{ background: '#FEE2E2', color: '#DC2626', padding: '12px', borderRadius: '8px', fontSize: '14px', marginBottom: '20px', textAlign: 'center' }}>{error}</div>}
          
          {step === 'phone' ? (
            <div>
              <div className="sg-form-group" style={{ marginBottom: '20px' }}>
                <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>கைபேசி எண்</label>
                <input 
                  type="tel" 
                  className="sg-input" 
                  placeholder="+91 98765 43210" 
                  value={phone} 
                  onChange={e => setPhone(e.target.value)} 
                  style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ccc' }}
                />
              </div>
              <button 
                className="sg-btn sg-btn--primary" 
                style={{ width: '100%', padding: '12px', background: '#7B1E3A', color: '#fff', borderRadius: '6px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }} 
                onClick={handleSendOtp}
              >
                OTP அனுப்பு
              </button>
            </div>
          ) : (
            <div>
              <div className="sg-form-group" style={{ marginBottom: '20px' }}>
                <label className="sg-label" style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>6 இலக்க OTP-ஐ உள்ளிடவும்</label>
                <input 
                  type="text" 
                  className="sg-input" 
                  placeholder="123456" 
                  maxLength={6} 
                  value={otp} 
                  onChange={e => setOtp(e.target.value)} 
                  style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ccc', letterSpacing: '8px', textAlign: 'center', fontSize: '20px' }} 
                />
              </div>
              <button 
                className="sg-btn sg-btn--primary" 
                style={{ width: '100%', padding: '12px', background: '#7B1E3A', color: '#fff', borderRadius: '6px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }} 
                onClick={handleRegister}
              >
                சரிபார்த்து பதிவு செய்
              </button>
            </div>
          )}

          <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#6B5B52' }}>
            ஏற்கனவே கணக்கு உள்ளதா? <Link href="/login" style={{ color: '#7B1E3A', fontWeight: 'bold', textDecoration: 'none' }}>உள்நுழைக</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
