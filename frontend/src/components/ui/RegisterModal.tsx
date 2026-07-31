"use client";

import { useState } from "react";
import { createPeserta } from "@/services/peserta.service";

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  program: {
    id: number;
    title: string;
  } | null;
  programsList?: { id: number; title: string }[];
}

export default function RegisterModal({
  isOpen,
  onClose,
  program,
  programsList = [],
}: RegisterModalProps) {
  const [selectedProgramId, setSelectedProgramId] = useState<number | undefined>(program?.id);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Nama lengkap wajib diisi.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await createPeserta({
        name,
        email: email || undefined,
        phone: phone || undefined,
        program_id: selectedProgramId || program?.id,
      });

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setName("");
        setEmail("");
        setPhone("");
        onClose();
      }, 2000);
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.message || "Gagal mendaftar. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b pb-3">
          <h3 className="text-xl font-bold text-slate-900">
            Form Pendaftaran Pelatihan
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-xl font-bold"
          >
            &times;
          </button>
        </div>

        {success ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600 text-2xl font-bold">
              ✓
            </div>
            <h4 className="text-lg font-semibold text-slate-900">
              Pendaftaran Berhasil!
            </h4>
            <p className="text-sm text-slate-600 mt-1">
              Terima kasih telah mendaftar. Tim kami akan segera menghubungi Anda.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Program Pelatihan
              </label>
              <select
                value={selectedProgramId || program?.id || ""}
                onChange={(e) => setSelectedProgramId(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              >
                {program && (
                  <option value={program.id}>{program.title}</option>
                )}
                {programsList
                  .filter((p) => p.id !== program?.id)
                  .map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Nama Lengkap *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Budi Santoso"
                className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="budi@example.com"
                className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Nomor Telepon / WA
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="081234567890"
                className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {error && (
              <p className="text-sm text-red-500">{error}</p>
            )}

            <div className="flex justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
              >
                {loading ? "Mengirim..." : "Kirim Pendaftaran"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
