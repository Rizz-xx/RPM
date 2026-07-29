export default function SkeletonCard({ lines = 2 }: { lines?: number }) {
  return (
    <div className="card p-4">
      <div className="w-full h-40 bg-slate-100 animate-pulse rounded" />

      <div className="mt-3">
        <div className="h-4 bg-slate-100 rounded w-3/4 animate-pulse" />
        <div className="mt-2 h-3 bg-slate-100 rounded w-1/2 animate-pulse" />
        {Array.from({ length: Math.max(0, lines - 2) }).map((_, i) => (
          <div key={i} className="mt-2 h-3 bg-slate-100 rounded w-2/3 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
