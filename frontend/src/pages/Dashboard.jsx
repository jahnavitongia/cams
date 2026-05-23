import { ClipboardList, Laptop, PackageCheck, ShieldCheck, Wrench, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Dashboard() {
  const { isAdmin, user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastLoadedAt, setLastLoadedAt] = useState(null);

  const refresh = async () => {
    setLoading(true);
    try {
      if (!isAdmin) return;
      const { data } = await api.get('/admin/dashboard');
      setStats(data);
      setLastLoadedAt(new Date());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    async function load() {
      if (!isAdmin) {
        setLoading(false);
        return;
      }
      await refresh();
    }
    load().catch(() => setLoading(false));
  }, [isAdmin]);

  if (!isAdmin) {
    const quickActions = [
      { to: '/my-assets', label: 'View assigned assets', hint: 'Track equipment you currently hold.' },
      { to: '/my-assets#request', label: 'Submit a request', hint: 'Ask for a laptop, monitor, or license.' }
    ];

    return (
      <div className="grid gap-4 lg:grid-cols-[1.25fr_.75fr]">
        <section className="app-panel rounded-3xl p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Employee portal</p>
          <h2 className="mt-3 text-3xl font-bold text-ink">Welcome, {user?.fullName}</h2>
          <p className="mt-3 max-w-2xl text-slate-600">Review assigned assets, submit new asset requests, and return equipment when it is no longer needed.</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium text-slate-600">
            <span className="rounded-full bg-slate-100 px-3 py-1.5">Assigned assets</span>
            <span className="rounded-full bg-slate-100 px-3 py-1.5">Request queue</span>
            <span className="rounded-full bg-slate-100 px-3 py-1.5">Return workflow</span>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {quickActions.map((action) => (
              <Link key={action.to} to={action.to} className="rounded-2xl border border-line bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <p className="font-semibold text-ink">{action.label}</p>
                <p className="mt-1 text-sm text-slate-500">{action.hint}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="app-panel rounded-3xl p-6">
          <ShieldCheck className="mb-4 text-mint" />
          <h3 className="font-bold text-ink">Protected workspace</h3>
          <p className="mt-2 text-sm text-slate-600">Your pages are secured with JWT authentication and role-based access.</p>
          <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            Tip: use the request form to describe the business reason. That helps admins approve faster.
          </div>
        </section>
      </div>
    );
  }

  const cards = [
    { label: 'Total Assets', value: stats?.totalAssets, icon: Laptop, color: 'text-brand' },
    { label: 'Available', value: stats?.availableAssets, icon: PackageCheck, color: 'text-emerald-600' },
    { label: 'Assigned', value: stats?.assignedAssets, icon: Users, color: 'text-blue-600' },
    { label: 'Maintenance', value: stats?.maintenanceAssets, icon: Wrench, color: 'text-amber-600' },
    { label: 'Users', value: stats?.employees, icon: ShieldCheck, color: 'text-slate-700' },
    { label: 'Pending Requests', value: stats?.pendingRequests, icon: ClipboardList, color: 'text-red-600' }
  ];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Admin dashboard</p>
          <h2 className="mt-2 text-3xl font-bold text-ink">Asset overview</h2>
          <p className="mt-2 text-sm text-slate-600">A live summary of inventory, staffing, and pending work.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={refresh} className="rounded-2xl border border-line bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50">
            Refresh dashboard
          </button>
          <div className="rounded-2xl border border-line bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
            {lastLoadedAt ? `Updated ${lastLoadedAt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}` : 'Loaded on demand'}
          </div>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="app-panel rounded-3xl p-5 transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">{label}</span>
              <Icon className={color} size={22} />
            </div>
            <div className="mt-4 text-3xl font-bold">{loading ? '...' : value}</div>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Link to="/assets" className="app-panel rounded-3xl p-5 transition hover:-translate-y-1 hover:shadow-xl lg:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Quick actions</p>
          <h3 className="mt-2 text-xl font-bold text-ink">Jump straight into operations</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-blue-50 p-4">
              <p className="font-semibold text-brand">Manage inventory</p>
              <p className="mt-1 text-sm text-slate-600">Add devices, assign employees, and update status.</p>
            </div>
            <div className="rounded-2xl bg-amber-50 p-4">
              <p className="font-semibold text-amber-700">Review requests</p>
              <p className="mt-1 text-sm text-slate-600">Approve or reject employee requests faster.</p>
            </div>
          </div>
        </Link>
        <div className="app-panel rounded-3xl p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Health check</p>
          <h3 className="mt-2 text-xl font-bold text-ink">Operational focus</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li className="flex items-center justify-between gap-3"><span>Pending approvals</span><span className="font-semibold text-amber-700">{loading ? '...' : stats?.pendingRequests ?? 0}</span></li>
            <li className="flex items-center justify-between gap-3"><span>Maintenance items</span><span className="font-semibold text-amber-700">{loading ? '...' : stats?.maintenanceAssets ?? 0}</span></li>
            <li className="flex items-center justify-between gap-3"><span>Available assets</span><span className="font-semibold text-emerald-700">{loading ? '...' : stats?.availableAssets ?? 0}</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
