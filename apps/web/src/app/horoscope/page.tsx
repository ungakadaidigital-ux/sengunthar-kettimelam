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
    <div className="max-w-2xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6 text-center">ஜாதக பொருத்தம் பார்க்க</h1>
      
      <Card>
        <CardBody className="flex flex-col gap-4">
          <h2 className="font-semibold text-primary">மணமகன் (Boy)</h2>
          <Input label="ராசி" value={form.boyRasi} onChange={e => setForm({...form, boyRasi: e.target.value})} />
          <Input label="நட்சத்திரம்" value={form.boyNakshatram} onChange={e => setForm({...form, boyNakshatram: e.target.value})} />

          <h2 className="font-semibold text-primary mt-4">மணமகள் (Girl)</h2>
          <Input label="ராசி" value={form.girlRasi} onChange={e => setForm({...form, girlRasi: e.target.value})} />
          <Input label="நட்சத்திரம்" value={form.girlNakshatram} onChange={e => setForm({...form, girlNakshatram: e.target.value})} />

          <Button onClick={handleMatch} className="mt-4">பொருத்தம் பார்</Button>
        </CardBody>
      </Card>

      {result && (
        <Card className="mt-6 border-2 border-primary">
          <CardBody className="text-center">
            <h2 className="text-xl font-bold mb-2">பொருத்தம்: {result.totalScore} / 10</h2>
            <p className="text-lg text-primary font-semibold">{result.message}</p>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
