'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

export default function EditProfilePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');
  
  const [form, setForm] = useState({
    fullName: '',
    gender: 'MALE',
    dob: '',
    maritalStatus: 'NEVER_MARRIED',
    heightCm: '',
    education: '',
    occupation: '',
    workLocation: '',
    aboutMe: '',
  });

  // ஏற்கனவே சுயவிவரம் இருந்தால் அதை லோடு செய்
  useEffect(() => {
    api.get<any>('/profiles/me')
      .then(res => {
        if (res) {
          setForm({
            fullName: res.fullName || '',
            gender: res.gender || 'MALE',
            dob: res.dob ? new Date(res.dob).toISOString().split('T')[0] : '',
            maritalStatus: res.maritalStatus || 'NEVER_MARRIED',
            heightCm: res.heightCm?.toString() || '',
            education: res.highestEducation || '',
            occupation: res.occupation || '',
            workLocation: res.workLocation || '',
            aboutMe: res.aboutMe || '',
          });
        }
      })
      .catch(() => {
        // சுயவிவரம் இல்லைனா புதிதாக உருவாக்கலாம்
      })
      .finally(() => setIsLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSaving(true);
    setMessage('');
    
    try {
      const payload = {
        ...form,
        heightCm: form.heightCm ? parseInt(form.heightCm) : null,
        dob: new Date(form.dob).toISOString(),
      };

      // சுயவிவரம் இருந்தால் PATCH, இல்லைனால் POST (API-ல் உள்ளபடி மாற்றிக்கொள்ளலாம்)
      await api.post('/profiles', payload); 
      
      setMessage('சுயவிவரம் வெற்றிகரமாகச் சேமிக்கப்பட்டது!');
      setTimeout(() => router.push('/profile'), 2000);
    } catch (err: any) {
      setMessage(err.message || 'சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.');
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) return <p style={{ textAlign: 'center', marginTop: '50px', color: '#7B1E3A' }}>லோடு செய்யப்படுகிறது...</p>;

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 24px' }}>
      <h1 style={{ fontSize: '24px', color: '#7B1E3A', marginBottom: '24px', fontWeight: 'bold' }}>
        சுயவிவரத்தைத் திருத்து
      </h1>

      <form onSubmit={handleSubmit} style={{ background: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        <div>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>முழு பெயர் *</label>
          <input required type="text" value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
        </div>

        <div>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>பாலினம் *</label>
          <select value={form.gender} onChange={e => setForm({...form, gender: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}>
            <option value="MALE">ஆண்</option>
            <option value="FEMALE">பெண்</option>
          </select>
        </div>

        <div>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>பிறந்த தேதி *</label>
          <input required type="date" value={form.dob} onChange={e => setForm({...form, dob: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
        </div>

        <div>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>திருமண நிலை</label>
          <select value={form.maritalStatus} onChange={e => setForm({...form, maritalStatus: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}>
            <option value="NEVER_MARRIED">திருமணமாகவில்லை</option>
            <option value="DIVORCED">விவாகரத்து</option>
            <option value="WIDOWED">விதவை / விதுரர்</option>
          </select>
        </div>

        <div>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>உயரம் (செ.மீ)</label>
          <input type="number" value={form.heightCm} onChange={e => setForm({...form, heightCm: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
        </div>

        <div>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>உயர் கல்வி</label>
          <input type="text" placeholder="உ.ம். B.E, MBA" value={form.education} onChange={e => setForm({...form, education: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
        </div>

        <div>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>தொழில்</label>
          <input type="text" placeholder="உ.ம். பொறியாளர்" value={form.occupation} onChange={e => setForm({...form, occupation: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
        </div>

        <div>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>பணி இருப்பிடம்</label>
          <input type="text" placeholder="உ.ம். சென்னை" value={form.workLocation} onChange={e => setForm({...form, workLocation: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
        </div>

        <div>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>என்னைப் பற்றி</label>
          <textarea rows={4} value={form.aboutMe} onChange={e => setForm({...form, aboutMe: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}></textarea>
        </div>

        {message && <p style={{ color: message.includes('வெற்றிகரமாக') ? 'green' : 'red', textAlign: 'center', fontWeight: 'bold' }}>{message}</p>}

        <button type="submit" disabled={isSaving} style={{ width: '100%', padding: '12px', background: '#7B1E3A', color: '#fff', borderRadius: '6px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>
          {isSaving ? 'சேமிக்கப்படுகிறது...' : 'சேமி'}
        </button>
      </form>
    </div>
  );
}
