'use client';
import { useState } from 'react';
import { Card, CardBody, Button, Input } from '@kettimelam/ui';
import { api } from '@/lib/api';

export default function HoroscopePage() {
  const [form, setForm] = useState({ boyRasi: '', boyNakshatram: '', girlRasi: '', girlNakshatram: '' });
  const [result, setResult] = useState<any>(null);

  async function handleMatch() {
    try {
      const res = await api.post<any>('/horoscope/match', form);
      setResult(res);
    } catch (err: any) {
      alert(err.message);
    }
  }

  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '28px', color: '#7B1E3A', fontWeight: 'bold', marginBottom: '24px', textAlign: 'center' }}>
        ஜாதக பொருத்தம் பார்க்க
      </h1>
      
      <Card style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <CardBody style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* மணமகன் விவரம் */}
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#7B1E3A', margin: '0 0 8px 0', borderBottom: '1px solid #E5D9D3', paddingBottom: '8px' }}>
            மணமகன் விவரம்
          </h2>
          <Input label="ராசி" placeholder="உ.ம். மேஷம்" value={form.boyRasi} onChange={(e: any) => setForm({...form, boyRasi: e.target.value})} />
          <Input label="நட்சத்திரம்" placeholder="உ.ம். அஸ்வினி" value={form.boyNakshatram} onChange={(e: any) => setForm({...form, boyNakshatram: e.target.value})} />

          {/* மணமகள் விவரம் */}
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#7B1E3A', margin: '16px 0 8px 0', borderBottom: '1px solid #E5D9D3', paddingBottom: '8px' }}>
            மணமகள் விவரம்
          </h2>
          <Input label="ராசி" placeholder="உ.ம். ரிஷபம்" value={form.girlRasi} onChange={(e: any) => setForm({...form, girlRasi: e.target.value})} />
          <Input label="நட்சத்திரம்" placeholder="உ.ம். பரணி" value={form.girlNakshatram} onChange={(e: any) => setForm({...form, girlNakshatram: e.target.value})} />

          <Button 
            onClick={handleMatch} 
            style={{ marginTop: '16px', background: '#7B1E3A', color: '#fff', padding: '12px', borderRadius: '6px', fontWeight: 'bold', border: 'none', cursor: 'pointer', width: '100%' }}
          >
            பொருத்தம் பார்
          </Button>
        </CardBody>
      </Card>

      {/* முடிவு பகுதி */}
      {result && (
        <Card style={{ marginTop: '24px', border: '2px solid #C9A227', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          <CardBody style={{ textAlign: 'center', padding: '32px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '12px', color: '#7B1E3A' }}>
              பொருத்தம்: {result.totalScore} / 10
            </h2>
            <p style={{ fontSize: '18px', color: '#6B5B52', fontWeight: 'bold' }}>
              {result.message}
            </p>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
