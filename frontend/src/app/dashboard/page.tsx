import StatisticCard from "@/components/dashboard/StatisticCard";

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        Dashboard RPM
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatisticCard
          title="Total Users"
          value={0}
        />

        <StatisticCard
          title="Total Program"
          value={0}
        />

        <StatisticCard
          title="Total Produk"
          value={0}
        />

        <StatisticCard
          title="Total Galeri"
          value={0}
        />
      </div>
    </div>
  );
}