import { AlertCircle, RotateCcw, Send, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import StatusBadge from '../components/StatusBadge';
import Toast from '../components/Toast';
import api from '../services/api';

export default function EmployeePortal() {
  const [assets, setAssets] = useState([]);
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState({ assetType: 'Laptop', reason: '' });
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const requestPresets = ['Laptop', 'Monitor', 'ID Card', 'Software License'];

  const load = async () => {
    setLoading(true);
    try {
      const [assetResult, requestResult] = await Promise.all([
        api.get('/employee/assets'),
        api.get('/employee/requests')
      ]);
      setAssets(assetResult.data);
      setRequests(requestResult.data);
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  };

  const filteredAssets = useMemo(() => {
    const term = search.trim().toLowerCase();
    return assets.filter((asset) => {
      const matchesStatus = !statusFilter || asset.status === statusFilter;
      const matchesSearch = !term || [asset.assetName, asset.assetType, asset.serialNumber, asset.brand]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term));
      return matchesStatus && matchesSearch;
    });
  }, [assets, search, statusFilter]);

  const stats = useMemo(() => ({
    assigned: assets.length,
    availableToRequest: requests.filter((request) => request.status === 'PENDING').length,
    approved: requests.filter((request) => request.status === 'APPROVED').length
  }), [assets, requests]);

  useEffect(() => {
    load();
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    try {
      await api.post('/employee/requests', form);
      setForm({ assetType: 'Laptop', reason: '' });
      setToast({ message: 'Request submitted' });
      load();
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    }
  };

  const returnAsset = async (id) => {
    await api.post(`/employee/assets/${id}/return`);
    setToast({ message: 'Asset returned' });
    load();
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_.9fr]">
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      <section className="app-panel overflow-hidden rounded-3xl">
        <div className="border-b border-line p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Assigned inventory</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-bold text-ink">My assets</h2>
            <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-brand">Return when finished</span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Assigned</p>
              <p className="mt-2 text-2xl font-bold text-ink">{stats.assigned}</p>
            </div>
            <div className="rounded-2xl bg-amber-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Pending requests</p>
              <p className="mt-2 text-2xl font-bold text-amber-700">{stats.availableToRequest}</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Approved</p>
              <p className="mt-2 text-2xl font-bold text-emerald-700">{stats.approved}</p>
            </div>
          </div>
        </div>
        <div className="p-5">
          <div className="mb-4 grid gap-3 md:grid-cols-[1fr_220px_auto]">
            <div className="flex items-center gap-2 rounded-2xl border border-line bg-white px-3 shadow-sm">
              <Search size={18} className="text-slate-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search assets by name, type, or serial" className="w-full py-2.5 outline-none" />
            </div>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-2xl border border-line bg-white px-3 py-3 outline-none shadow-sm">
              <option value="">All statuses</option>
              <option value="ASSIGNED">Assigned</option>
              <option value="AVAILABLE">Available</option>
              <option value="MAINTENANCE">Maintenance</option>
            </select>
            <button onClick={() => { setSearch(''); setStatusFilter(''); }} className="rounded-2xl border border-line bg-white px-4 py-3 font-semibold shadow-sm hover:bg-slate-50">Clear</button>
          </div>
          {loading ? <p className="text-slate-500">Loading assets...</p> : filteredAssets.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-line bg-slate-50 p-6 text-center text-slate-500">No assets assigned yet.</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredAssets.map((asset) => (
                <div key={asset.id} className="rounded-3xl border border-line bg-white p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-ink">{asset.assetName}</h3>
                      <p className="text-sm text-slate-500">{asset.assetType} · {asset.serialNumber}</p>
                    </div>
                    <StatusBadge status={asset.status} />
                  </div>
                  <button onClick={() => returnAsset(asset.id)} className="mt-4 flex items-center gap-2 rounded-2xl border border-line bg-white px-3 py-2.5 text-sm font-semibold hover:bg-slate-50">
                    <RotateCcw size={16} /> Return asset
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="space-y-6">
        <form id="request" onSubmit={submit} className="app-panel rounded-3xl p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Need equipment</p>
          <h2 className="mb-4 mt-2 text-2xl font-bold text-ink">Request asset</h2>
          <div className="mb-4 flex flex-wrap gap-2">
            {requestPresets.map((preset) => (
              <button key={preset} type="button" onClick={() => setForm({ ...form, assetType: preset })} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${form.assetType === preset ? 'bg-brand text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                {preset}
              </button>
            ))}
          </div>
          <label className="mb-3 block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Asset type</span>
            <select value={form.assetType} onChange={(e) => setForm({ ...form, assetType: e.target.value })} className="w-full rounded-2xl border border-line bg-white px-3 py-3 outline-none shadow-sm">
              <option>Laptop</option>
              <option>Monitor</option>
              <option>ID Card</option>
              <option>Software License</option>
              <option>Other</option>
            </select>
          </label>
          <label className="mb-4 block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Reason</span>
            <textarea value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className="min-h-24 w-full rounded-2xl border border-line bg-white px-3 py-3 outline-none shadow-sm" placeholder="Business need or project context" />
          </label>
          <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand px-4 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700">
            <Send size={17} /> Submit request
          </button>
          <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            <div className="flex items-start gap-3">
              <AlertCircle size={18} className="mt-0.5 text-amber-600" />
              <p>Include a short reason and project context. Clear requests are easier for admins to approve quickly.</p>
            </div>
          </div>
        </form>

        <div className="app-panel overflow-hidden rounded-3xl">
          <div className="border-b border-line p-4">
            <h3 className="font-bold text-ink">Request status</h3>
          </div>
          <div className="divide-y divide-line">
            {requests.length === 0 ? <p className="p-4 text-sm text-slate-500">No requests submitted.</p> : requests.map((request) => (
              <div key={request.id} className="flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-semibold text-ink">{request.assetType}</p>
                  <p className="text-xs text-slate-500">{new Date(request.requestedAt).toLocaleDateString()}</p>
                </div>
                <StatusBadge status={request.status} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
