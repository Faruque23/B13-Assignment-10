export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[45vh] w-full max-w-7xl items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 rounded-xl border border-teal-100 bg-surface px-5 py-3 shadow-sm">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand border-t-transparent" />
        <p className="text-sm font-semibold text-slate-700">Loading content...</p>
      </div>
    </div>
  );
}
