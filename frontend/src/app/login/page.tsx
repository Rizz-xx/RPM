"use client";

import { useState } from "react";
import { login } from "@/services/auth.service";
import { useRouter } from "next/navigation";
import { setToken, setUser } from "@/lib/auth";
import GuestGuard from "@/components/auth/GuestGuard";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError("");

        const response = await login({ username, password });

        setToken(response.data.access_token);
        setUser(response.data.user);

        console.log("Login berhasil:", response);

        router.replace("/dashboard");

    } catch (error) {
      console.error(error);

      setError("Username atau password salah");
    } finally {
      setLoading(false);
    }
  };

  return (
    <GuestGuard>
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">
          RPM Admin Login
        </h1>

        <div className="space-y-4">

          <input
            type="text"
            placeholder="Username"
            className="w-full border p-2 rounded"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <p className="text-red-500 text-sm">
              {error}
            </p>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-gray-900 text-white p-2 rounded"
          >
            {loading ? "Loading..." : "Login"}
          </button>

        </div>
      </div>
    </main>
    </GuestGuard>
  );
}