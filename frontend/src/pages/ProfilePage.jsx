import { Save, UserCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import Toast from '../components/Toast';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ fullName: '', email: '', newPassword: '' });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setForm({
      fullName: user?.fullName || '',
      email: user?.email || '',
      newPassword: ''
    });
  }, [user]);

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);

    try {
      await updateProfile({
        fullName: form.fullName,
        email: form.email,
        newPassword: form.newPassword
      });

      setForm((previous) => ({ ...previous, newPassword: '' }));
      setToast({ type: 'success', message: 'Profile updated successfully.' });
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />

      <section className="app-panel rounded-3xl p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-50 text-brand">
            <UserCircle2 size={22} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Account settings</p>
            <h2 className="text-2xl font-bold text-ink">My profile</h2>
          </div>
        </div>

        <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Full name</span>
            <input
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full rounded-2xl border border-line bg-white px-3 py-3 outline-none shadow-sm"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Email</span>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-2xl border border-line bg-white px-3 py-3 outline-none shadow-sm"
            />
          </label>

          <label className="block md:col-span-2">
            <span className="mb-1 block text-sm font-medium text-slate-700">New password (optional)</span>
            <input
              type="password"
              value={form.newPassword}
              onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
              placeholder="Leave blank to keep current password"
              className="w-full rounded-2xl border border-line bg-white px-3 py-3 outline-none shadow-sm"
            />
          </label>

          <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="text-sm text-slate-500">Role: {user?.roles?.includes('ROLE_ADMIN') ? 'Admin' : 'Employee'}</p>
            <button
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-2xl bg-brand px-4 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:translate-y-0 disabled:opacity-60"
            >
              <Save size={18} /> {saving ? 'Saving...' : 'Save changes'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
