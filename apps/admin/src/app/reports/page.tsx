'use client';

import { useEffect, useState } from 'react';
import { Card, CardBody, Button, Badge } from '@kettimelam/ui';
import { api } from '@/lib/api';

interface ReportData {
  id: string;
  reason: string;
  description: string;
  status: string;
  createdAt: string;
}

export default function ReportsPage() {
  const [reports, setReports] = useState<ReportData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    try {
      const res = await api.get<ReportData[]>('/admin/reports');
      setReports(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  async function handleResolve(id: string, status: 'RESOLVED' | 'DISMISSED') {
    try {
      await api.post(`/admin/reports/${id}/resolve`, { status });
      loadData();
    } catch (err: any) {
      alert(err.message);
    }
  }

  if (isLoading) return <p className="p-8">Loading reports...</p>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">User Reports</h1>
      {reports.length === 0 ? (
        <Card><CardBody>No reports to show.</CardBody></Card>
      ) : (
        reports.map(report => (
          <Card key={report.id} className="mb-4">
            <CardBody className="flex flex-col gap-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-danger">{report.reason}</h3>
                  <p className="text-sm">{report.description}</p>
                  <p className="text-xs text-gray-500 mt-1">Reported on: {new Date(report.createdAt).toLocaleDateString()}</p>
                </div>
                <Badge variant={report.status === 'RESOLVED' ? 'verified' : 'default'}>
                  {report.status}
                </Badge>
              </div>
              {report.status === 'OPEN' && (
                <div className="flex gap-2 mt-2">
                  <Button size="sm" onClick={() => handleResolve(report.id, 'RESOLVED')}>Resolve</Button>
                  <Button size="sm" variant="danger" onClick={() => handleResolve(report.id, 'DISMISSED')}>Dismiss</Button>
                </div>
              )}
            </CardBody>
          </Card>
        ))
      )}
    </div>
  );
}
