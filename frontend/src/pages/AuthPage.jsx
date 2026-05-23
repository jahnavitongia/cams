import { Building2, Lock, Mail, UserRound } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Toast from '../components/Toast';
import { useAuth } from '../context/AuthContext';

export default function AuthPage({ mode }) {
  const isLogin = mode === 'login';
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', password: '', role: 'EMPLOYEE' });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      if (isLogin) await login(form.email, form.password);
      else await register(form);
      navigate('/');
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.15fr_.85fr]">
      <section className="relative hidden overflow-hidden bg-[#0F172A] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.3),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(15,118,110,0.22),transparent_35%)]" />
        <div className="absolute left-12 top-12 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand shadow-lg shadow-blue-950/30">
            <Building2 />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-300">CAMS</p>
            <h1 className="text-2xl font-bold">Corporate Asset Management System</h1>
          </div>
        </div>
        <div className="relative max-w-xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Operational clarity</p>
          <h2 className="text-5xl font-bold leading-tight">Track assets, assignments, and requests from one clean workspace.</h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">A clearer dashboard, faster requests, and fewer bottlenecks for admins and employees.</p>
        </div>
        <div className="relative grid grid-cols-3 gap-4 text-sm text-slate-200">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">Laptops</div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">Licenses</div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">ID Cards</div>
        </div>
      </section>
      <section className="flex items-center justify-center p-6 sm:p-10">
        <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
        <form onSubmit={submit} className="app-panel w-full max-w-md rounded-3xl p-6 sm:p-8">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">{isLogin ? 'Welcome back' : 'Create account'}</p>
            <h2 className="mt-2 text-2xl font-bold text-ink">{isLogin ? 'Sign in to CAMS' : 'Register for CAMS'}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Access the asset portal, monitor requests, and keep equipment flows organized.</p>
          </div>
          {!isLogin && (
            <label className="mb-4 block">
              <span className="mb-1 block text-sm font-medium text-slate-700">Full name</span>
              <div className="flex items-center gap-2 rounded-2xl border border-line bg-white px-3 shadow-sm">
                <UserRound size={18} className="text-slate-400" />
                <input className="w-full py-3 outline-none" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
              </div>
            </label>
          )}
          <label className="mb-4 block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Email</span>
            <div className="flex items-center gap-2 rounded-2xl border border-line bg-white px-3 shadow-sm">
              <Mail size={18} className="text-slate-400" />
              <input type="email" className="w-full py-3 outline-none" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
          </label>
          <label className="mb-4 block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Password</span>
            <div className="flex items-center gap-2 rounded-2xl border border-line bg-white px-3 shadow-sm">
              <Lock size={18} className="text-slate-400" />
              <input type="password" className="w-full py-3 outline-none" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
          </label>
          {!isLogin && (
            <label className="mb-6 block">
              <span className="mb-1 block text-sm font-medium text-slate-700">Role</span>
              <select className="w-full rounded-2xl border border-line bg-white px-3 py-3 outline-none shadow-sm" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                <option value="EMPLOYEE">Employee</option>
                <option value="ADMIN">Admin</option>
              </select>
            </label>
          )}
          <button disabled={loading} className="w-full rounded-2xl bg-brand px-4 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:translate-y-0 disabled:opacity-60">
            {loading ? 'Please wait...' : isLogin ? 'Login' : 'Register'}
          </button>
          <p className="mt-5 text-center text-sm text-slate-600">
            {isLogin ? 'Need an account?' : 'Already registered?'}{' '}
            <Link className="font-semibold text-brand" to={isLogin ? '/register' : '/login'}>
              {isLogin ? 'Register' : 'Login'}
            </Link>
          </p>
          {isLogin && <p className="mt-4 rounded-2xl border border-blue-100 bg-blue-50 p-3 text-xs text-blue-700">Demo admin: admin@cams.com / admin123</p>}
        </form>
      </section>
    </div>
  );
}
