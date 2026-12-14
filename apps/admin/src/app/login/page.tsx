'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { Button, Card, CardBody, Input } from '@kettimelam/ui';

export default function AdminLoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Vercel-ல் உள்ள Environment Variable-ஐப் பயன்படுத்துதல்
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      
      const res = await fetch(`${API_URL}/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) throw new Error('தவறான மின்னஞ்சல் அல்லது கடவுச்சொல்');
      
      const data = await res.json();
      login(data.admin, data.accessToken);
    } catch (err: any) {
      setError(err.message || 'உள்நுழைவு தோல்வியடைந்தது');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#FAF7F5' }}>
      <Card style={{ width: '100%', maxWidth: '420px', background: '#fff', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
        <CardBody style={{ padding: '40px' }}>
          
          {/* லோகோ மற்றும் பிராண்ட் பெயர் */}
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <img 
              src="/logo.png" 
              alt="Sengunthar Kettimelam Logo" 
              style={{ width: '80px', height: '80px', objectFit: 'contain', margin: '0 auto 12px auto' }} 
            />
            <h1 style={{ color: '#7B1E3A', margin: 0, fontSize: '24px', fontWeight: 'bold' }}>
              செங்குந்தர் கெட்டிமேளம்
            </h1>
            <p style={{ color: '#C9A227', fontSize: '14px', fontWeight: 'bold', marginTop: '4px' }}>
              நிர்வாகப் பலகை (Admin Panel)
            </p>
          </div>
          
          {error && (
            <div style={{ background: '#FEE2E2', color: '#DC2626', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px', textAlign: 'center' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <Input 
              label="மின்னஞ்சல் (Email)" 
              type="email" 
              value={email} 
              onChange={(e: any) => setEmail(e.target.value)} 
              placeholder="admin@example.com"
              required 
            />
            <Input 
              label="கடவுச்சொல் (Password)" 
              type="password" 
              value={password} 
              onChange={(e: any) => setPassword(e.target.value)} 
              placeholder="••••••••"
              required 
            />
            <Button type="submit" disabled={isLoading} style={{ background: '#7B1E3A', color: '#fff', padding: '12px', borderRadius: '6px', fontWeight: 'bold', marginTop: '8px' }}>
              {isLoading ? 'உள்நுழைகிறது...' : 'உள்நுழைக'}
            </Button>
          </form>
          
        </CardBody>
      </Card>
    </div>
  );
}
