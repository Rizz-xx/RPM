"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { logout } from "@/lib/auth";
import { useAuth } from "@/hooks/useAuth";
import { menus } from "@/constants/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  const initial = user?.name?.charAt(0).toUpperCase() ?? "A";

  return (
    <aside
      style={{
        width: "260px",
        minWidth: "260px",
        height: "100vh",
        position: "sticky",
        top: 0,
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(180deg, #B52C10 0%, #7d1d12 55%, #4a1009 100%)",
        boxShadow: "4px 0 24px rgba(181,44,16,0.18)",
        zIndex: 30,
      }}
    >
      {/* Decorative circles */}
      <div style={{
        position: "absolute", top: "-60px", right: "-60px",
        width: "200px", height: "200px", borderRadius: "50%",
        background: "rgba(255,255,255,0.05)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "80px", left: "-50px",
        width: "160px", height: "160px", borderRadius: "50%",
        background: "rgba(255,255,255,0.04)", pointerEvents: "none",
      }} />

      {/* ── Logo ── */}
      <div style={{
        padding: "1.5rem 1.25rem 1.25rem",
        borderBottom: "1px solid rgba(255,255,255,0.12)",
        position: "relative", zIndex: 1,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div style={{
            width: "42px", height: "42px", borderRadius: "12px",
            background: "rgba(255,255,255,0.18)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.25)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 800, fontSize: "1rem", color: "#fff", flexShrink: 0,
          }}>
            RP
          </div>
          <div>
            <p style={{ color: "#fff", fontWeight: 700, fontSize: "0.95rem", lineHeight: 1.3 }}>
              Dani Handmade (Rumah Pelatihan)
            </p>
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.72rem" }}>
              Panel Administrasi
            </p>
          </div>
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav style={{ flex: 1, padding: "1rem 0.75rem", overflowY: "auto", position: "relative", zIndex: 1 }}>
        <p style={{
          fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.08em",
          color: "rgba(255,255,255,0.4)", textTransform: "uppercase",
          padding: "0.25rem 0.5rem 0.75rem",
        }}>
          Menu Utama
        </p>

        <ul style={{ display: "flex", flexDirection: "column", gap: "0.25rem", listStyle: "none", margin: 0, padding: 0 }}>
          {menus.map((menu) => {
            const isActive = pathname === menu.href || pathname.startsWith(menu.href + "/");
            const Icon = menu.icon;

            return (
              <li key={menu.href}>
                <Link
                  href={menu.href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.65rem 0.85rem",
                    borderRadius: "0.75rem",
                    fontWeight: isActive ? 700 : 500,
                    fontSize: "0.9rem",
                    color: isActive ? "#fff" : "rgba(255,255,255,0.7)",
                    background: isActive
                      ? "rgba(255,255,255,0.2)"
                      : "transparent",
                    backdropFilter: isActive ? "blur(4px)" : "none",
                    border: isActive
                      ? "1px solid rgba(255,255,255,0.25)"
                      : "1px solid transparent",
                    transition: "all 0.2s ease",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                      e.currentTarget.style.color = "#fff";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "rgba(255,255,255,0.7)";
                    }
                  }}
                >
                  <span style={{
                    width: "32px", height: "32px", borderRadius: "8px",
                    background: isActive ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <Icon size={16} />
                  </span>
                  <span>{menu.title}</span>

                  {isActive && (
                    <span style={{
                      marginLeft: "auto", width: "6px", height: "6px",
                      borderRadius: "50%", background: "#fff",
                    }} />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ── User info + Logout ── */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.12)",
        padding: "1rem 0.75rem",
        position: "relative", zIndex: 1,
      }}>
        {/* User card */}
        <div style={{
          display: "flex", alignItems: "center", gap: "0.75rem",
          padding: "0.65rem 0.85rem",
          background: "rgba(255,255,255,0.1)",
          borderRadius: "0.75rem",
          border: "1px solid rgba(255,255,255,0.15)",
          marginBottom: "0.5rem",
        }}>
          <div style={{
            width: "36px", height: "36px", borderRadius: "50%",
            background: "rgba(255,255,255,0.25)",
            border: "2px solid rgba(255,255,255,0.4)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 700, fontSize: "0.9rem", color: "#fff", flexShrink: 0,
          }}>
            {initial}
          </div>
          <div style={{ minWidth: 0 }}>
            <p style={{
              color: "#fff", fontWeight: 600, fontSize: "0.85rem",
              lineHeight: 1.3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
            }}>
              {user?.name ?? "Administrator"}
            </p>
            <p style={{
              color: "rgba(255,255,255,0.55)", fontSize: "0.72rem",
              textTransform: "capitalize",
            }}>
              {user?.role ?? "Admin"}
            </p>
          </div>
        </div>

        {/* Logout button */}
        <button
          id="btn-logout"
          onClick={handleLogout}
          style={{
            width: "100%", display: "flex", alignItems: "center", gap: "0.75rem",
            padding: "0.65rem 0.85rem",
            borderRadius: "0.75rem",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.75)",
            fontWeight: 600, fontSize: "0.875rem",
            cursor: "pointer", transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.15)";
            e.currentTarget.style.color = "#fff";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.06)";
            e.currentTarget.style.color = "rgba(255,255,255,0.75)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
          }}
        >
          <span style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: "rgba(255,255,255,0.08)",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <LogOut size={15} />
          </span>
          Keluar
        </button>
      </div>
    </aside>
  );
}
