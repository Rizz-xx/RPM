"use client";

import { useState } from "react";
import { login } from "@/services/auth.service";
import { setToken, setUser } from "@/lib/auth";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
  if (!username || !password) {
    setError("Username dan password wajib diisi.");
    return;
  }

  try {
    setLoading(true);
    setError("");

    // auth.service.ts sudah mengembalikan response.data
    const data = await login({
      username,
      password,
    });

    console.log("Login Response:", data);

    // Jika backend mengembalikan { success, data }
    const loginData = data.data ?? data;

    if (!loginData?.access_token) {
      setError(
        "Terjadi kesalahan pada server. Respons tidak valid, silakan coba lagi."
      );
      return;
    }

    setToken(loginData.access_token);
    setUser(loginData.user);

    console.log("Token berhasil disimpan");
    console.log("Redirect ke dashboard");

    window.location.href = "/dashboard";
  } catch (err: any) {
    console.error("Login error:", err);

    const serverMessage =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message;

    setError(
      typeof serverMessage === "string"
        ? serverMessage
        : "Username atau password salah. Silakan coba lagi."
    );
  } finally {
    setLoading(false);
  }
};

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <main className="min-h-screen flex" style={{ background: "#f8f5f1" }}>
      {/* ── Left brand panel ── */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(150deg, #B52C10 0%, #7d1d12 60%, #4a1009 100%)",
        }}
      >
        {/* decorative circles */}
        <div
          style={{
            position: "absolute",
            top: "-80px",
            right: "-80px",
            width: "320px",
            height: "320px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-60px",
            left: "-60px",
            width: "260px",
            height: "260px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "160px",
            right: "30px",
            width: "140px",
            height: "140px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
          }}
        />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-4">
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "rgba(255,255,255,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: "1.25rem",
              color: "#fff",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.25)",
            }}
          >
            RP
          </div>
          <div>
            <p
              style={{
                color: "#fff",
                fontWeight: 700,
                fontSize: "1.25rem",
                lineHeight: 1.2,
              }}
            >
              Dani Handmade (Rumah Pelatihan)
            </p>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.8rem" }}>
              Makassar
            </p>
          </div>
        </div>

        {/* Center tagline */}
        <div className="relative z-10">
          <h1
            style={{
              color: "#fff",
              fontSize: "2.5rem",
              fontWeight: 800,
              lineHeight: 1.15,
              marginBottom: "1rem",
            }}
          >
            Kelola konten
            <br />
            dengan mudah &<br />
            efisien.
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: "1rem",
              lineHeight: 1.7,
            }}
          >
            Panel administrasi untuk mengelola program,
            <br />
            produk, galeri, dan informasi publik.
          </p>

          {/* Feature bullets */}
          <div
            style={{
              marginTop: "2.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.85rem",
            }}
          >
            {[
              "Manajemen program pelatihan",
              "Pengelolaan produk & galeri",
              "Sistem autentikasi aman",
            ].map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                }}
              >
                <div
                  style={{
                    width: "22px",
                    height: "22px",
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.2)",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 6l3 3 5-5"
                      stroke="white"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    fontSize: "0.9rem",
                  }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p
          className="relative z-10"
          style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.78rem" }}
        >
          © 2026 Dani Handmade (Rumah Pelatihan). Hak cipta dilindungi.
        </p>
      </div>

      {/* ── Right form panel ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Mobile logo */}
        <div className="flex lg:hidden items-center gap-3 mb-10">
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: "#B52C10",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: "1.1rem",
              color: "#fff",
            }}
          >
            RP
          </div>
          <div>
            <p
              style={{
                fontWeight: 700,
                fontSize: "1.15rem",
                color: "#111827",
              }}
            >
              Dani Handmade (Rumah Pelatihan)
            </p>
            <p style={{ fontSize: "0.78rem", color: "#6b7280" }}>Makassar</p>
          </div>
        </div>

        <div style={{ width: "100%", maxWidth: "420px" }}>
          {/* Heading */}
          <div style={{ marginBottom: "2rem" }}>
            <h2
              style={{
                fontSize: "1.75rem",
                fontWeight: 800,
                color: "#111827",
                marginBottom: "0.4rem",
              }}
            >
              Selamat datang
            </h2>
            <p style={{ color: "#6b7280", fontSize: "0.95rem" }}>
              Masuk ke panel administrasi Anda
            </p>
          </div>

          {/* Card */}
          <div
            style={{
              background: "#fff",
              borderRadius: "1.25rem",
              border: "1px solid rgba(226,232,240,0.9)",
              boxShadow: "0 20px 60px rgba(15,23,42,0.10)",
              padding: "2rem",
            }}
          >
            {/* Error message */}
            {error && (
              <div
                style={{
                  background: "rgba(181,44,16,0.07)",
                  border: "1px solid rgba(181,44,16,0.25)",
                  borderRadius: "0.75rem",
                  padding: "0.85rem 1rem",
                  marginBottom: "1.25rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.6rem",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  style={{ flexShrink: 0 }}
                >
                  <circle
                    cx="8"
                    cy="8"
                    r="7"
                    stroke="#B52C10"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M8 5v3M8 10.5v.5"
                    stroke="#B52C10"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                <p
                  style={{
                    color: "#B52C10",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                  }}
                >
                  {error}
                </p>
              </div>
            )}

            {/* Username field */}
            <div style={{ marginBottom: "1.1rem" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: "#374151",
                  marginBottom: "0.45rem",
                }}
              >
                Username
              </label>
              <div style={{ position: "relative" }}>
                <span
                  style={{
                    position: "absolute",
                    left: "0.9rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#9ca3af",
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  id="username"
                  type="text"
                  placeholder="Masukkan username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoComplete="username"
                  style={{
                    width: "100%",
                    padding: "0.75rem 0.9rem 0.75rem 2.75rem",
                    borderRadius: "0.75rem",
                    border: "1.5px solid #e5e7eb",
                    fontSize: "0.95rem",
                    outline: "none",
                    transition: "border-color 0.2s",
                    background: "#fafafa",
                    color: "#111827",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#B52C10";
                    e.target.style.boxShadow = "0 0 0 3px rgba(181,44,16,0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#e5e7eb";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
            </div>

            {/* Password field */}
            <div style={{ marginBottom: "1.5rem" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: "#374151",
                  marginBottom: "0.45rem",
                }}
              >
                Password
              </label>
              <div style={{ position: "relative" }}>
                <span
                  style={{
                    position: "absolute",
                    left: "0.9rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#9ca3af",
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoComplete="current-password"
                  style={{
                    width: "100%",
                    padding: "0.75rem 3rem 0.75rem 2.75rem",
                    borderRadius: "0.75rem",
                    border: "1.5px solid #e5e7eb",
                    fontSize: "0.95rem",
                    outline: "none",
                    transition: "border-color 0.2s",
                    background: "#fafafa",
                    color: "#111827",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#B52C10";
                    e.target.style.boxShadow = "0 0 0 3px rgba(181,44,16,0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#e5e7eb";
                    e.target.style.boxShadow = "none";
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "0.9rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#9ca3af",
                    background: "none",
                    border: "none",
                    padding: "0",
                    cursor: "pointer",
                  }}
                  aria-label={
                    showPassword ? "Sembunyikan password" : "Tampilkan password"
                  }
                >
                  {showPassword ? (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Submit button */}
            <button
              id="btn-login"
              type="button"
              onClick={handleLogin}
              disabled={loading}
              style={{
                width: "100%",
                padding: "0.85rem",
                background: loading ? "#d97a66" : "#B52C10",
                color: "#fff",
                borderRadius: "0.75rem",
                fontWeight: 700,
                fontSize: "1rem",
                border: "none",
                cursor: loading ? "not-allowed" : "pointer",
                transition: "background 0.2s, transform 0.15s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
              }}
              onMouseEnter={(e) => {
                if (!loading) e.currentTarget.style.background = "#91210d";
              }}
              onMouseLeave={(e) => {
                if (!loading) e.currentTarget.style.background = "#B52C10";
              }}
            >
              {loading ? (
                <>
                  <svg
                    style={{ animation: "spin 1s linear infinite" }}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                  Memproses...
                </>
              ) : (
                <>
                  Masuk
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>
          </div>

          <p
            style={{
              textAlign: "center",
              marginTop: "1.5rem",
              fontSize: "0.82rem",
              color: "#9ca3af",
            }}
          >
            Hanya untuk administrator yang berwenang.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </main>
  );
}
