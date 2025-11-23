import React from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { api } from '../../lib/api';
import { useToast } from '../../components/toast/ToastProvider';
import { apiBase } from '../../lib/env';

export default function ReportView() {
  const { id } = useParams();
  const [report, setReport] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const { toast } = useToast();
  async function markFixed() {
    try {
      const { data } = await api.post(`/reports/${id}/resolve`);
      setReport(data);
      toast('Report marked as fixed!');
    } catch (e) {
      setError('Failed to mark as fixed');
    }
  }

  const location = useLocation();

  React.useEffect(() => {
    async function load() {
      try {
        // If navigate passed the created report in state, use it immediately
        if (location.state && location.state.report) {
          setReport(location.state.report);
          setLoading(false);
          return;
        }
        const { data } = await api.get(`/reports/${id}`);
        setReport(data);
      } catch (e) {
        setError('Failed to load report');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id, location.state]);

  if (loading) return <div className="p-8 text-lg">Loading…</div>;
  if (error) return <div className="p-8 text-red-500">{error}</div>;
  if (!report) return <div className="p-8 text-red-500">Report not found</div>;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-cyan-100 p-4 md:p-8 animate-fade-in">
      <div className="max-w-2xl mx-auto glass p-6 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-primary mb-4">Report Details</h2>
        <div className="mb-2"><b>Building:</b> {report.building}</div>
        <div className="mb-2"><b>Department:</b> {report.department}</div>
        <div className="mb-2"><b>Room:</b> {report.room}</div>
        <div className="mb-2"><b>PC No:</b> {report.pcNo}</div>
        <div className="mb-2"><b>Description:</b> {report.description}</div>
        <div className="mb-2"><b>Priority:</b> {report.priority}</div>
        <div className="mb-2"><b>Status:</b> {report.status}</div>
        <div className="mb-2"><b>Submitted At:</b> {new Date(report.createdAt).toLocaleString()}</div>
        {report.photos && report.photos.length > 0 && (
          <div className="mb-2">
            <b>Images:</b>
            <div className="flex gap-2 mt-2 flex-wrap">
              {report.photos.map((url, i) => {
                // If URL is relative (starts with '/'), prefix with API base so it loads from backend
                const finalUrl = (typeof url === 'string' && url.startsWith('/')) ? `${apiBase().replace(/\/+$/, '')}${url}` : url
                return <img key={i} src={finalUrl} alt="Report" className="w-32 h-32 object-cover rounded shadow" />
              })}
            </div>
          </div>
        )}
        <div className="mt-6 flex gap-4 items-center">
          <Link to="/reporter" className="px-4 py-2 rounded bg-primary text-white font-bold shadow hover:scale-105 transition-transform">Back to Dashboard</Link>
          {(report.status !== 'resolved' && report.status !== 'closed') && (
            <button onClick={markFixed} className="px-4 py-2 rounded bg-green-600 text-white font-bold shadow hover:scale-105 transition-transform">Fixed</button>
          )}
        </div>
        {error && <div className="mt-2 text-red-500">{error}</div>}
      </div>
    </div>
  );
}
