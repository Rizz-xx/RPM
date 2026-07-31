"use client";

import { useEffect, useState } from "react";
import StatisticCard from "@/components/dashboard/StatisticCard";
import { getDashboard } from "@/services/dashboard.service";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ErrorMessage from "@/components/ui/ErrorMessage";

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await getDashboard();
      setData(res.data);
    } catch (err: any) {
      console.error(err);
      setError("Gagal memuat statistik dashboard. Pastikan Anda telah login.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} retry={fetchStats} />;
  }

  const stats = data?.statistics || {};

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Admin RPM</h1>
        <p className="text-sm text-slate-600">Overview data dan aktivitas website Rumah Pelatihan.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatisticCard title="Total Users" value={stats.total_users ?? 0} />
        <StatisticCard title="Total Program" value={stats.total_programs ?? 0} />
        <StatisticCard title="Total Produk" value={stats.total_produk ?? 0} />
        <StatisticCard title="Total Galeri" value={stats.total_galeri ?? 0} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Latest Programs */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Program Terbaru</h2>
          <div className="space-y-3">
            {data?.latest_programs?.length ? (
              data.latest_programs.map((item: any) => (
                <div key={item.id} className="flex items-center justify-between border-b pb-2 text-sm">
                  <span className="font-medium text-slate-800">{item.title}</span>
                  <span className="text-xs text-slate-500">
                    {new Date(item.created_at).toLocaleDateString("id-ID")}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500">Belum ada data program.</p>
            )}
          </div>
        </div>

        {/* Latest Products */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Produk Terbaru</h2>
          <div className="space-y-3">
            {data?.latest_produk?.length ? (
              data.latest_produk.map((item: any) => (
                <div key={item.id} className="flex items-center justify-between border-b pb-2 text-sm">
                  <span className="font-medium text-slate-800">{item.name}</span>
                  <span className="text-xs text-slate-500">
                    {new Date(item.created_at).toLocaleDateString("id-ID")}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500">Belum ada data produk.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}