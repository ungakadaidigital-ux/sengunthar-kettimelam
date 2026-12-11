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
      .catch(() => alert('Failed to load reports'))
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

  if (isLoading) return <p style={{ padding: '24px' }}>Loading reports...</p>;

  return (
    <div style={{ padding: '32px' }}>
      <h1 style={{ fontSize: '28px', marginBottom: '24px' }}>User Reports</h1>
      {reports.length === 0 ? (
        <p>No open reports.</p>
      ) : (
        reports.map(report => (
          <div key={report.id} style={{ background: 'white', padding: '24px', borderRadius: '12px', border: '1px solid #E5DDD7', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h3 style={{ color: '#B3261E', margin: '0 0 8px 0' }}>{report.reason}</h3>
              <p style={{ margin: '0 0 8px 0', fontSize: '14px' }}>{report.description}</p>
              <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>
                Reported by: {report.reporter.email || report.reporter.phone} | Date: {new Date(report.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => handleResolve(report.id, 'RESOLVED')} style={{ background: '#1E7B4A', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>Resolve</button>
              <button onClick={() => handleResolve(report.id, 'DISMISSED')} style={{ background: 'transparent', border: '1px solid #ccc', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>Dismiss</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
