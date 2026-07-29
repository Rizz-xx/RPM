import SkeletonCard from "@/components/ui/SkeletonCard";

export default function Loading() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <div className="space-y-4">
        <div className="h-8 bg-slate-100 w-3/4 rounded animate-pulse" />
        <div className="h-4 bg-slate-100 w-full rounded animate-pulse" />
        <div className="h-4 bg-slate-100 w-full rounded animate-pulse" />
      </div>
    </main>
  );
}
