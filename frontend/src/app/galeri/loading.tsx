import SkeletonCard from "@/components/ui/SkeletonCard";

export default function Loading() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="heading-1 mb-6">Galeri</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          // @ts-ignore
          <SkeletonCard key={i} lines={1} />
        ))}
      </div>
    </main>
  );
}
