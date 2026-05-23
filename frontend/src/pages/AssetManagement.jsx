import { Edit2, Plus, Search, Trash2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import StatusBadge from '../components/StatusBadge';
import Toast from '../components/Toast';
import api from '../services/api';

const emptyAsset = {
  assetName: '',
  assetType: '',
  brand: '',
  serialNumber: '',
  purchaseDate: '',
  warrantyExpiry: '',
  status: 'AVAILABLE'
};

export default function AssetManagement() {
  const [assets, setAssets] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(emptyAsset);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [lastLoadedAt, setLastLoadedAt] = useState(null);

  const loadAssets = async ({ targetPage = page } = {}) => {
    setLoading(true);
    try {
      const params = { page: targetPage, size: 8 };
      if (search.trim()) params.search = search.trim();
      if (status) params.status = status;
      const { data } = await api.get('/admin/assets', { params });
      setAssets(data.content || []);
      setTotalPages(data.totalPages || 1);
      setLastLoadedAt(new Date());
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAssets();
  }, [page, status]);

  useEffect(() => {
    api.get('/admin/employees').then(({ data }) => setEmployees(data)).catch(() => {});
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    try {
      if (editingId) {
        await api.put(`/admin/assets/${editingId}`, form);
        setToast({ message: 'Asset updated' });
      } else {
        await api.post('/admin/assets', form);
        setToast({ message: 'Asset added' });
      }
      setForm(emptyAsset);
      setEditingId(null);
      loadAssets();
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    }
  };

  const edit = (asset) => {
    setEditingId(asset.id);
    setForm({
      assetName: asset.assetName,
      assetType: asset.assetType,
      brand: asset.brand || '',
      serialNumber: asset.serialNumber,
      purchaseDate: asset.purchaseDate || '',
      warrantyExpiry: asset.warrantyExpiry || '',
      status: asset.status
    });
  };

  const remove = async (id) => {
    if (!confirm('Delete this asset?')) return;
    await api.delete(`/admin/assets/${id}`);
    setToast({ message: 'Asset deleted' });
    loadAssets();
  };

  const assign = async (assetId, employeeId) => {
    if (!employeeId) return;
    await api.post(`/admin/assets/${assetId}/assign`, { employeeId: Number(employeeId) });
    setToast({ message: 'Asset assigned' });
    loadAssets();
  };

  const exportCsv = () => {
    const headers = ['Asset Name', 'Type', 'Brand', 'Serial Number', 'Purchase Date', 'Warranty Expiry', 'Status', 'Assigned To'];
    const rows = assets.map((asset) => [
      asset.assetName,
      asset.assetType,
      asset.brand || '',
      asset.serialNumber,
      asset.purchaseDate || '',
      asset.warrantyExpiry || '',
      asset.status,
      asset.assignedEmployeeName || ''
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cams-assets.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const stats = useMemo(() => ({
    total: assets.length,
    available: assets.filter((asset) => asset.status === 'AVAILABLE').length,
    assigned: assets.filter((asset) => asset.status === 'ASSIGNED').length,
    maintenance: assets.filter((asset) => asset.status === 'MAINTENANCE').length
  }), [assets]);

  return (
    <div className="space-y-6">
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      <section className="app-panel rounded-3xl p-5">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Asset inventory</p>
            <h2 className="mt-2 text-2xl font-bold text-ink">Manage company assets</h2>
            <p className="mt-1 text-sm text-slate-600">Track device lifecycle, assign equipment, and keep the catalog tidy.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={loadAssets} className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-brand">Refresh</button>
            <button onClick={exportCsv} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">Export CSV</button>
            <div className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-brand">Create, edit, assign</div>
          </div>
        </div>
        <div className="mb-4 grid gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Shown</p>
            <p className="mt-2 text-2xl font-bold text-ink">{stats.total}</p>
          </div>
          <div className="rounded-2xl bg-emerald-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Available</p>
            <p className="mt-2 text-2xl font-bold text-emerald-700">{stats.available}</p>
          </div>
          <div className="rounded-2xl bg-blue-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Assigned</p>
            <p className="mt-2 text-2xl font-bold text-brand">{stats.assigned}</p>
          </div>
          <div className="rounded-2xl bg-amber-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Maintenance</p>
            <p className="mt-2 text-2xl font-bold text-amber-700">{stats.maintenance}</p>
          </div>
        </div>
        <form onSubmit={submit} className="grid gap-3 md:grid-cols-4">
          {[
            ['assetName', 'Asset name'],
            ['assetType', 'Asset type'],
            ['brand', 'Brand'],
            ['serialNumber', 'Serial number']
          ].map(([key, label]) => (
            <input key={key} required={key !== 'brand'} placeholder={label} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="rounded-2xl border border-line bg-white px-3 py-3 outline-none shadow-sm focus:border-brand" />
          ))}
          <input type="date" value={form.purchaseDate} onChange={(e) => setForm({ ...form, purchaseDate: e.target.value })} className="rounded-2xl border border-line bg-white px-3 py-3 outline-none shadow-sm" />
          <input type="date" value={form.warrantyExpiry} onChange={(e) => setForm({ ...form, warrantyExpiry: e.target.value })} className="rounded-2xl border border-line bg-white px-3 py-3 outline-none shadow-sm" />
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="rounded-2xl border border-line bg-white px-3 py-3 outline-none shadow-sm">
            <option value="AVAILABLE">Available</option>
            <option value="MAINTENANCE">Maintenance</option>
          </select>
          <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand px-4 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700">
            <Plus size={18} /> {editingId ? 'Update Asset' : 'Add Asset'}
          </button>
        </form>
      </section>

      <section className="app-panel overflow-hidden rounded-3xl">
        <div className="flex flex-col gap-3 border-b border-line p-4 md:flex-row md:items-center">
          <form onSubmit={(event) => { event.preventDefault(); setPage(0); loadAssets({ targetPage: 0 }); }} className="flex flex-1 flex-col gap-3 md:flex-row md:items-center">
            <div className="flex flex-1 items-center gap-2 rounded-2xl border border-line bg-white px-3 shadow-sm">
              <Search size={18} className="text-slate-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, type, serial" className="w-full py-2.5 outline-none" />
            </div>
            <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(0); }} className="rounded-2xl border border-line bg-white px-3 py-3 outline-none shadow-sm md:w-44">
              <option value="">All statuses</option>
              <option value="AVAILABLE">Available</option>
              <option value="ASSIGNED">Assigned</option>
              <option value="MAINTENANCE">Maintenance</option>
            </select>
            <button type="submit" className="rounded-2xl border border-line bg-white px-4 py-3 font-semibold shadow-sm hover:bg-slate-50">Search</button>
          </form>
        </div>
        <div className="table-scroll overflow-x-auto">
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-3">Asset</th>
                <th className="p-3">Type</th>
                <th className="p-3">Serial</th>
                <th className="p-3">Warranty</th>
                <th className="p-3">Status</th>
                <th className="p-3">Assigned To</th>
                <th className="p-3">Assign</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="p-4 text-slate-500" colSpan="8">Loading assets...</td></tr>
              ) : assets.length === 0 ? (
                <tr><td className="p-8 text-center text-slate-500" colSpan="8">No assets match your current filters.</td></tr>
              ) : assets.map((asset) => (
                <tr key={asset.id} className="border-t border-line">
                  <td className="p-3 font-semibold text-ink">{asset.assetName}<span className="block text-xs font-normal text-slate-500">{asset.brand}</span></td>
                  <td className="p-3">{asset.assetType}</td>
                  <td className="p-3">{asset.serialNumber}</td>
                  <td className="p-3">{asset.warrantyExpiry || '-'}</td>
                  <td className="p-3"><StatusBadge status={asset.status} /></td>
                  <td className="p-3">{asset.assignedEmployeeName || '-'}</td>
                  <td className="p-3">
                    <select disabled={asset.status === 'MAINTENANCE'} onChange={(e) => assign(asset.id, e.target.value)} defaultValue="" className="w-40 rounded-2xl border border-line bg-white px-2 py-2.5 outline-none disabled:bg-slate-100">
                      <option value="">Employee</option>
                      {employees.map((employee) => <option key={employee.id} value={employee.id}>{employee.fullName}</option>)}
                    </select>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <button onClick={() => edit(asset)} className="rounded-2xl border border-line bg-white p-2.5 hover:bg-slate-50" aria-label="Edit"><Edit2 size={16} /></button>
                      <button onClick={() => remove(asset.id)} className="rounded-2xl border border-line bg-white p-2.5 text-red-600 hover:bg-red-50" aria-label="Delete"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-line p-4 text-sm">
          <span className="text-slate-500">{lastLoadedAt ? `Updated ${lastLoadedAt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}` : 'Waiting for data'}</span>
          <button disabled={page === 0} onClick={() => setPage(page - 1)} className="rounded-2xl border border-line bg-white px-3 py-2.5 font-semibold disabled:opacity-40">Previous</button>
          <span className="text-slate-600">Page {page + 1} of {totalPages}</span>
          <button disabled={page + 1 >= totalPages} onClick={() => setPage(page + 1)} className="rounded-2xl border border-line bg-white px-3 py-2.5 font-semibold disabled:opacity-40">Next</button>
        </div>
      </section>
    </div>
  );
}
