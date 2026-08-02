"use client";

import { type LucideIcon } from "lucide-react";

interface StatisticCardProps {
  title: string;
  value: number;
  icon?: LucideIcon;
  accent?: string;
}

export default function StatisticCard({
  title,
  value,
  icon: Icon,
  accent = "#B52C10",
}: StatisticCardProps) {
  return (
    <div
      style={{
        position: "relative",
        background: "#fff",
        borderRadius: "1.25rem",
        border: "1px solid rgba(226,232,240,0.9)",
        boxShadow: "0 4px 24px rgba(15,23,42,0.06)",
        padding: "1.5rem",
        overflow: "hidden",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 12px 40px rgba(181,44,16,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 24px rgba(15,23,42,0.06)";
      }}
    >
      {/* Top accent strip */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: `linear-gradient(90deg, ${accent}, ${accent}88)`,
          borderRadius: "1.25rem 1.25rem 0 0",
        }}
      />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <p
            style={{
              fontSize: "0.8rem",
              fontWeight: 600,
              color: "#6b7280",
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              marginBottom: "0.5rem",
            }}
          >
            {title}
          </p>
          <p
            style={{
              fontSize: "2rem",
              fontWeight: 800,
              color: "#111827",
              lineHeight: 1.1,
            }}
          >
            {value.toLocaleString("id-ID")}
          </p>
        </div>

        {Icon && (
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: `linear-gradient(135deg, ${accent}18, ${accent}08)`,
              border: `1px solid ${accent}20`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              color: accent,
            }}
          >
            <Icon size={22} />
          </div>
        )}
      </div>
    </div>
  );
}