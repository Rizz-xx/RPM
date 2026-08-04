"use client";

import { useEffect, useState } from "react";
import { Users, BookOpen, Package, Image } from "lucide-react";
import StatisticCard from "@/components/dashboard/StatisticCard";
import { getDashboard } from "@/services/dashboard.service";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { useAuth } from "@/hooks/useAuth";

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useAuth();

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

  // Greeting based on time
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Selamat Pagi" : hour < 17 ? "Selamat Siang" : "Selamat Malam";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      {/* ── Welcome Section ── */}
      <div
        style={{
          background: "linear-gradient(135deg, #B52C10 0%, #7d1d12 60%, #4a1009 100%)",
          borderRadius: "1.25rem",
          padding: "2rem 2.5rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: "-40px",
            right: "-40px",
            width: "180px",
            height: "180px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-30px",
            left: "30%",
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          <p
            style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: "0.9rem",
              fontWeight: 500,
              marginBottom: "0.25rem",
            }}
          >
            {greeting}, {user?.name ?? "Administrator"} 👋
          </p>
          <h1
            style={{
              color: "#fff",
              fontSize: "1.75rem",
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: "0.5rem",
            }}
          >
            Dashboard Admin Dani Handmade (Rumah Pelatihan)
          </h1>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.88rem" }}>
            Overview data dan aktivitas website Dani Handmade (Rumah Pelatihan).
          </p>
        </div>
      </div>

      {/* ── Statistic Cards ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "1.25rem",
        }}
      >
        <StatisticCard
          title="Total Users"
          value={stats.total_users ?? 0}
          icon={Users}
          accent="#B52C10"
        />
        <StatisticCard
          title="Total Program"
          value={stats.total_programs ?? 0}
          icon={BookOpen}
          accent="#0e7490"
        />
        <StatisticCard
          title="Total Produk"
          value={stats.total_produk ?? 0}
          icon={Package}
          accent="#7c3aed"
        />
        <StatisticCard
          title="Total Galeri"
          value={stats.total_galeri ?? 0}
          icon={Image}
          accent="#c2410c"
        />
      </div>

      {/* ── Latest Data Cards ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {/* Latest Programs */}
        <div
          style={{
            background: "#fff",
            borderRadius: "1.25rem",
            border: "1px solid rgba(226,232,240,0.9)",
            boxShadow: "0 4px 24px rgba(15,23,42,0.06)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "1.25rem 1.5rem",
              borderBottom: "1px solid rgba(226,232,240,0.7)",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, rgba(181,44,16,0.12), rgba(181,44,16,0.04))",
                border: "1px solid rgba(181,44,16,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#B52C10",
                flexShrink: 0,
              }}
            >
              <BookOpen size={16} />
            </div>
            <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827" }}>
              Program Terbaru
            </h2>
          </div>
          <div style={{ padding: "0.5rem 0" }}>
            {data?.latest_programs?.length ? (
              data.latest_programs.map((item: any) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0.85rem 1.5rem",
                    borderBottom: "1px solid rgba(226,232,240,0.5)",
                    transition: "background 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(248,245,241,0.8)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <span
                    style={{
                      fontWeight: 600,
                      fontSize: "0.88rem",
                      color: "#1e293b",
                    }}
                  >
                    {item.title}
                  </span>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "#94a3b8",
                      flexShrink: 0,
                      marginLeft: "1rem",
                    }}
                  >
                    {new Date(item.created_at).toLocaleDateString("id-ID")}
                  </span>
                </div>
              ))
            ) : (
              <p
                style={{
                  padding: "1.5rem",
                  textAlign: "center",
                  color: "#94a3b8",
                  fontSize: "0.88rem",
                }}
              >
                Belum ada data program.
              </p>
            )}
          </div>
        </div>

        {/* Latest Products */}
        <div
          style={{
            background: "#fff",
            borderRadius: "1.25rem",
            border: "1px solid rgba(226,232,240,0.9)",
            boxShadow: "0 4px 24px rgba(15,23,42,0.06)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "1.25rem 1.5rem",
              borderBottom: "1px solid rgba(226,232,240,0.7)",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, rgba(124,58,237,0.12), rgba(124,58,237,0.04))",
                border: "1px solid rgba(124,58,237,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#7c3aed",
                flexShrink: 0,
              }}
            >
              <Package size={16} />
            </div>
            <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827" }}>
              Produk Terbaru
            </h2>
          </div>
          <div style={{ padding: "0.5rem 0" }}>
            {data?.latest_produk?.length ? (
              data.latest_produk.map((item: any) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0.85rem 1.5rem",
                    borderBottom: "1px solid rgba(226,232,240,0.5)",
                    transition: "background 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(248,245,241,0.8)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <span
                    style={{
                      fontWeight: 600,
                      fontSize: "0.88rem",
                      color: "#1e293b",
                    }}
                  >
                    {item.name}
                  </span>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "#94a3b8",
                      flexShrink: 0,
                      marginLeft: "1rem",
                    }}
                  >
                    {new Date(item.created_at).toLocaleDateString("id-ID")}
                  </span>
                </div>
              ))
            ) : (
              <p
                style={{
                  padding: "1.5rem",
                  textAlign: "center",
                  color: "#94a3b8",
                  fontSize: "0.88rem",
                }}
              >
                Belum ada data produk.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}