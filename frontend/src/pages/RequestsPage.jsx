import { Check, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import StatusBadge from '../components/StatusBadge';
import Toast from '../components/Toast';
import api from '../services/api';

export default function RequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [lastLoadedAt, setLastLoadedAt] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/requests');
      setRequests(data);
      setLastLoadedAt(new Date());
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const update = async (id, status) => {
    await api.patch(`/admin/requests/${id}/status`, { status });
    setToast({ message: `Request ${status.toLowerCase()}` });
    load();
  };

  const filteredRequests = useMemo(() => {
    const term = search.trim().toLowerCase();
    return requests.filter((request) => {
      const matchesStatus = !statusFilter || request.status === statusFilter;
      const matchesSearch = !term || [request.employeeName, request.assetType, request.reason]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term));
      return matchesStatus && matchesSearch;
    });
  }, [requests, search, statusFilter]);

  const summary = useMemo(() => ({
    total: requests.length,
    pending: requests.filter((request) => request.status === 'PENDING').length,
    approved: requests.filter((request) => request.status === 'APPROVED').length,
    rejected: requests.filter((request) => request.status === 'REJECTED').length
  }), [requests]);

  return (
    <section className="app-panel overflow-hidden rounded-3xl">
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      <div className="border-b border-line p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Employee requests</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-bold text-ink">Review asset requests</h2>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full bg-slate-100 px-3 py-1.5 text-slate-700">All: {summary.total}</span>
            <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-700">Pending: {summary.pending}</span>
            <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-emerald-700">Approved: {summary.approved}</span>
            <span className="rounded-full bg-red-50 px-3 py-1.5 text-red-700">Rejected: {summary.rejected}</span>
          </div>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_220px_auto]">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search employee, asset type, or reason" className="rounded-2xl border border-line bg-white px-3 py-3 outline-none shadow-sm" />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-2xl border border-line bg-white px-3 py-3 outline-none shadow-sm">
            <option value="">All statuses</option>
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>
          <button onClick={() => { setSearch(''); setStatusFilter(''); }} className="rounded-2xl border border-line bg-white px-4 py-3 font-semibold shadow-sm hover:bg-slate-50">Clear</button>
        </div>
      </div>
      <div className="table-scroll overflow-x-auto">
        <table className="w-full min-w-[780px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="p-3">Employee</th>
              <th className="p-3">Asset Type</th>
              <th className="p-3">Reason</th>
              <th className="p-3">Requested</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td className="p-4 text-slate-500" colSpan="6">Loading requests...</td></tr>
            ) : filteredRequests.length === 0 ? (
              <tr><td className="p-8 text-center text-slate-500" colSpan="6">No requests match your current filters.</td></tr>
            ) : filteredRequests.map((request) => (
              <tr key={request.id} className="border-t border-line">
                <td className="p-3 font-semibold">{request.employeeName}</td>
                <td className="p-3">{request.assetType}</td>
                <td className="p-3">{request.reason || '-'}</td>
                <td className="p-3">{new Date(request.requestedAt).toLocaleDateString()}</td>
                <td className="p-3"><StatusBadge status={request.status} /></td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button disabled={request.status !== 'PENDING'} onClick={() => update(request.id, 'APPROVED')} className="rounded-2xl border border-line bg-white p-2.5 text-emerald-700 shadow-sm disabled:opacity-40" aria-label="Approve"><Check size={16} /></button>
                    <button disabled={request.status !== 'PENDING'} onClick={() => update(request.id, 'REJECTED')} className="rounded-2xl border border-line bg-white p-2.5 text-red-700 shadow-sm disabled:opacity-40" aria-label="Reject"><X size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-line p-4 text-sm text-slate-500">
        <span>{lastLoadedAt ? `Updated ${lastLoadedAt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}` : 'Waiting for data'}</span>
        <button onClick={load} className="rounded-2xl border border-line bg-white px-3 py-2.5 font-semibold text-slate-700 shadow-sm hover:bg-slate-50">Refresh requests</button>
      </div>
    </section>
  );
}
