export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-ink/20 border-t-cobalt" />
        <p className="text-sm text-slate-600">Loading admin console...</p>
      </div>
    </div>
  );
}