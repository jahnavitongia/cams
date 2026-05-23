const styles = {
  AVAILABLE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  ASSIGNED: 'bg-blue-50 text-blue-700 border-blue-200',
  MAINTENANCE: 'bg-amber-50 text-amber-700 border-amber-200',
  PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
  APPROVED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  REJECTED: 'bg-red-50 text-red-700 border-red-200',
  RETURNED: 'bg-slate-100 text-slate-700 border-slate-200'
};

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex rounded border px-2 py-1 text-xs font-semibold ${styles[status] || styles.RETURNED}`}>
      {status?.replace('_', ' ')}
    </span>
  );
}
