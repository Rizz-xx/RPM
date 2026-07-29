import SkeletonCard from "@/components/ui/SkeletonCard";

export default function RootLoading() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          // @ts-ignore
          <SkeletonCard key={i} />
        ))}
      </div>
    </main>
  );
}
