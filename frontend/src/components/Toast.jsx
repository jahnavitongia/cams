export default function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4 lg:inset-x-auto lg:right-5 lg:top-5 lg:justify-end">
      <div className={`pointer-events-auto w-full max-w-sm rounded-2xl border px-4 py-3 text-sm font-medium shadow-panel ${
        type === 'error' ? 'border-red-200 bg-red-50 text-red-700' : 'border-emerald-200 bg-emerald-50 text-emerald-700'
      }`}>
        <div className="flex items-start gap-4">
          <span className="flex-1 leading-6">{message}</span>
          <button onClick={onClose} className="rounded-full px-2 py-1 text-xs font-semibold underline-offset-4 hover:underline">Close</button>
        </div>
      </div>
    </div>
  );
}
