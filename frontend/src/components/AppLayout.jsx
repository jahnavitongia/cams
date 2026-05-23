import { BarChart3, ClipboardList, Laptop, LogOut, Menu, PackageCheck, Settings, UserRound } from 'lucide-react';
import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const baseLinks = [
  { to: '/', label: 'Dashboard', icon: BarChart3 },
  { to: '/assets', label: 'Assets', icon: Laptop, adminOnly: true },
  { to: '/requests', label: 'Requests', icon: ClipboardList, adminOnly: true },
  { to: '/my-assets', label: 'My Assets', icon: PackageCheck },
  { to: '/profile', label: 'Profile', icon: Settings }
];

export default function AppLayout() {
  const { user, isAdmin, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const links = baseLinks.filter((link) => !link.adminOnly || isAdmin);

  const doLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen lg:flex">
      {open && <button type="button" aria-label="Close navigation" onClick={() => setOpen(false)} className="fixed inset-0 z-20 cursor-default bg-slate-950/40 lg:hidden" />}
      <aside className={`${open ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-30 flex w-72 flex-col border-r border-line bg-white/95 p-5 shadow-panel transition-transform duration-200 ease-out backdrop-blur lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:shadow-none`}>
        <div className="mb-8 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand text-white shadow-lg shadow-blue-200">
            <PackageCheck size={22} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">CAMS</p>
            <h1 className="text-lg font-bold text-ink">Asset Control</h1>
          </div>
        </div>
        <nav className="flex-1 space-y-2 overflow-y-auto pr-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `flex items-center gap-3 rounded px-3 py-2.5 text-sm font-medium transition ${
                isActive ? 'rounded-2xl bg-blue-50 text-brand ring-1 ring-blue-100' : 'rounded-2xl text-slate-600 hover:bg-slate-100 hover:text-ink'
              }`}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-6 rounded-2xl border border-line bg-slate-50 p-3">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-white text-slate-700 shadow-sm">
              <UserRound size={17} />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">{user?.fullName}</p>
              <p className="truncate text-xs text-slate-500">{isAdmin ? 'Admin' : 'Employee'}</p>
            </div>
          </div>
          <button onClick={doLogout} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 border-b border-line bg-white/85 px-4 py-3 backdrop-blur-xl lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button onClick={() => setOpen(!open)} className="rounded-xl border border-line bg-white p-2 shadow-sm lg:hidden" aria-label="Toggle navigation">
                <Menu size={20} />
              </button>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Corporate Asset Management System</p>
                <h2 className="text-xl font-bold text-ink">Enterprise asset workspace</h2>
              </div>
            </div>
            <div className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
              {isAdmin ? 'Admin access' : 'Employee access'}
            </div>
          </div>
        </header>
        <main className="p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
