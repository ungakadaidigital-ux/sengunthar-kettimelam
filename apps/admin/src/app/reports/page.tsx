'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

interface ReportData {
  id: string;
  reason: string;
  description: string;
  createdAt: string;
  reporter: { email: string | null; phone: string | null };
}

export default function AdminReportsPage() {
  const [reports, setReports] = useState<ReportData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = () => {
    api.get<ReportData[]>('/reports')
      .then(res => setReports(res))
      .catch(() => alert('புகார்களை ஏற்ற முடியவில்லை'))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => { loadData(); }, []);

  async function handleResolve(id: string, status: 'RESOLVED' | 'DISMISSED') {
    try {
      await api.patch(`/reports/${id}`, { status });
      loadData();
    } catch (err: any) {
      alert(err.message);
    }
  }

  if (isLoading) return <p style={{ padding: '24px', textAlign: 'center', color: '#7B1E3A', fontWeight: 'bold' }}>புகார்கள் ஏற்றப்படுகிறது...</p>;

  return (
    <div style={{ padding: '32px', maxWidth: '900px', margin: '0 auto' }}>
      
      {/* தலைப்பு தமிழில் */}
      <h1 style={{ fontSize: '28px', color: '#7B1E3A', fontWeight: 'bold', marginBottom: '24px' }}>
        பயனர் புகார்கள்
      </h1>
      
      {reports.length === 0 ? (
        <p style={{ color: '#6B5B52', fontSize: '16px' }}>திறந்த நிலையில் உள்ள புகார்கள் எதுவும் இல்லை.</p>
      ) : (
        reports.map(report => (
          <div key={report.id} style={{ background: 'white', padding: '24px', borderRadius: '12px', border: '1px solid #E5DDD7', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
            
            <div style={{ flex: '1 1 300px' }}>
              <h3 style={{ color: '#B3261E', margin: '0 0 8px 0', fontSize: '18px', fontWeight: 'bold' }}>
                காரணம்: {report.reason}
              </h3>
              <p style={{ margin: '0 0 12px 0', fontSize: '15px', color: '#1F1410' }}>{report.description}</p>
              <p style={{ margin: 0, fontSize: '13px', color: '#6B5B52' }}>
                புகார் அளித்தவர்: <strong>{report.reporter.email || report.reporter.phone || 'தெரியவில்லை'}</strong> | தேதி: {new Date(report.createdAt).toLocaleDateString('ta-IN')}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <button 
                onClick={() => handleResolve(report.id, 'RESOLVED')} 
                style={{ background: '#1E7B4A', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                தீர்வு காண்
              </button>
              <button 
                onClick={() => handleResolve(report.id, 'DISMISSED')} 
                style={{ background: 'transparent', color: '#6B5B52', border: '1px solid #ccc', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                நிராகரி
              </button>
            </div>

          </div>
        ))
      )}
    </div>
  );
}
