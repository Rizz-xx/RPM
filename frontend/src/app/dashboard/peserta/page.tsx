"use client";

import { useEffect, useState } from "react";
import {
  getPeserta,
  createPeserta,
  updatePeserta,
  deletePeserta,
  PesertaPayload,
} from "@/services/peserta.service";
import { getPrograms } from "@/services/program.service";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { Plus, Edit2, Trash2, Search, UserCheck } from "lucide-react";

export default function AdminPesertaPage() {
  const [pesertaList, setPesertaList] = useState<any[]>([]);
  const [programsList, setProgramsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formProgramId, setFormProgramId] = useState<number | undefined>();
  const [submitting, setSubmitting] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");
      const [pesertaData, programData] = await Promise.all([
        getPeserta(),
        getPrograms(),
      ]);
      setPesertaList(pesertaData || []);
      setProgramsList(programData || []);
    } catch (err: any) {
      console.error(err);
      setError("Gagal memuat data peserta pelatihan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openCreateModal = () => {
    setEditingItem(null);
    setFormName("");
    setFormEmail("");
    setFormPhone("");
    setFormProgramId(programsList[0]?.id);
    setIsModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setEditingItem(item);
    setFormName(item.name || "");
    setFormEmail(item.email || "");
    setFormPhone(item.phone || "");
    setFormProgramId(item.program_id);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    try {
      setSubmitting(true);
      const payload: PesertaPayload = {
        name: formName,
        email: formEmail || undefined,
        phone: formPhone || undefined,
        program_id: formProgramId ? Number(formProgramId) : undefined,
      };

      if (editingItem) {
        await updatePeserta(editingItem.id, payload);
      } else {
        await createPeserta(payload);
      }

      setIsModalOpen(false);
      fetchData();
    } catch (err: any) {
      alert(err?.response?.data?.message || "Gagal menyimpan data peserta.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus peserta ini?")) return;

    try {
      await deletePeserta(id);
      fetchData();
    } catch (err: any) {
      alert(err?.response?.data?.message || "Gagal menghapus peserta.");
    }
  };

  const filteredPeserta = pesertaList.filter((item) => {
    if (!search.trim()) return true;
    const term = search.toLowerCase();
    return (
      item.name?.toLowerCase().includes(term) ||
      item.email?.toLowerCase().includes(term) ||
      item.phone?.toLowerCase().includes(term) ||
      item.programs?.title?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Peserta Pelatihan</h1>
          <p className="text-sm text-slate-600">Kelola daftar peserta yang telah mendaftar ke program pelatihan.</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 rounded-xl bg-[#B52C10] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#91210d] transition"
        >
          <Plus size={18} />
          <span>Tambah Peserta</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
        <input
          type="text"
          placeholder="Cari nama, email, atau program..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-slate-300 pl-9 pr-4 py-2 text-sm focus:border-[#B52C10] focus:outline-none bg-white"
        />
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <LoadingSpinner />
        </div>
      ) : error ? (
        <ErrorMessage message={error} retry={fetchData} />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm text-slate-700">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b">
              <tr>
                <th className="px-6 py-4">Nama Peserta</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Nomor Telepon / WA</th>
                <th className="px-6 py-4">Program Pelatihan</th>
                <th className="px-6 py-4">Tanggal Daftar</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPeserta.length ? (
                filteredPeserta.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-semibold text-slate-900">{item.name}</td>
                    <td className="px-6 py-4 text-slate-600">{item.email || "-"}</td>
                    <td className="px-6 py-4 text-slate-600">{item.phone || "-"}</td>
                    <td className="px-6 py-4 font-medium text-emerald-600">
                      {item.programs?.title || "Umum"}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500">
                      {item.registered_at
                        ? new Date(item.registered_at).toLocaleDateString("id-ID")
                        : "-"}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => openEditModal(item)}
                        className="inline-flex p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="inline-flex p-2 text-red-500 hover:text-red-700 rounded-lg hover:bg-red-50"
                        title="Hapus"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                    Belum ada data peserta.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl space-y-4">
            <h3 className="text-xl font-bold text-slate-900">
              {editingItem ? "Edit Data Peserta" : "Tambah Peserta Pelatihan"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Contoh: Budi Santoso"
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-[#B52C10] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="budi@example.com"
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-[#B52C10] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nomor Telepon / WA</label>
                <input
                  type="tel"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  placeholder="081234567890"
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-[#B52C10] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Program Pelatihan</label>
                <select
                  value={formProgramId || ""}
                  onChange={(e) => setFormProgramId(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-[#B52C10] focus:outline-none"
                >
                  <option value="">-- Pilih Program --</option>
                  {programsList.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-lg bg-[#B52C10] px-5 py-2 text-sm font-semibold text-white hover:bg-[#91210d] disabled:opacity-50"
                >
                  {submitting ? "Menyimpan..." : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
