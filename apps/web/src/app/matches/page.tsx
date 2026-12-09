'use client';
import { useState } from 'react';
import { Card, CardBody, Button, Input } from '@kettimelam/ui';
import { api } from '@/lib/api';

export default function MatchesPage() {
  const [profiles, setProfiles] = useState<any[]>([]);
  const [search, setSearch] = useState({ location: '' });

  async function handleSearch() {
    const res = await api.get<any>(`/profiles/search?location=${search.location}`);
    setProfiles(res.items);
  }

  async function sendInterest(receiverId: string) {
    try {
      await api.post('/interests', { receiverId });
      alert('Interest sent successfully!');
    } catch (err: any) {
      alert(err.message);
    }
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Find Your Match</h1>
      
      <Card className="mb-6">
        <CardBody className="flex gap-4 items-end">
          <Input label="Location" placeholder="Chennai, Coimbatore" value={search.location} onChange={e => setSearch({...search, location: e.target.value})} />
          <Button onClick={handleSearch}>Search</Button>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {profiles.map(p => (
          <Card key={p.id}>
            <CardBody className="flex flex-col gap-2">
              <h2 className="text-lg font-bold">{p.fullName}</h2>
              <p className="text-sm text-gray-600">{p.occupation} | {p.workLocation}</p>
              <p className="text-sm">{p.highestEducation}</p>
              <Button size="sm" className="mt-2" onClick={() => sendInterest(p.userId)}>Send Interest</Button>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
