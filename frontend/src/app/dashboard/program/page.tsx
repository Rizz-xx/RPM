"use client";

import { useEffect, useState } from "react";
import {
  getPrograms,
  createProgram,
  updateProgram,
  deleteProgram,
  ProgramPayload,
} from "@/services/program.service";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { Plus, Edit2, Trash2, Search } from "lucide-react";

export default function AdminProgramPage() {
  const [programs, setPrograms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProgram, setEditingProgram] = useState<any | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formStartDate, setFormStartDate] = useState("");
  const [formEndDate, setFormEndDate] = useState("");
  const [formPrice, setFormPrice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchProgramsList = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getPrograms({ search });
      setPrograms(data || []);
    } catch (err: any) {
      console.error(err);
      setError("Gagal memuat data program.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProgramsList();
  }, [search]);

  const openCreateModal = () => {
    setEditingProgram(null);
    setFormTitle("");
    setFormDescription("");
    setFormStartDate("");
    setFormEndDate("");
    setFormPrice("");
    setIsModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setEditingProgram(item);
    setFormTitle(item.title || "");
    setFormDescription(item.description || "");
    setFormStartDate(item.start_date ? new Date(item.start_date).toISOString().split("T")[0] : "");
    setFormEndDate(item.end_date ? new Date(item.end_date).toISOString().split("T")[0] : "");
    setFormPrice(item.price ? String(item.price) : "");
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    try {
      setSubmitting(true);
      const payload: ProgramPayload = {
        title: formTitle,
        description: formDescription || undefined,
        start_date: formStartDate || undefined,
        end_date: formEndDate || undefined,
        price: formPrice ? Number(formPrice) : 0,
      };

      if (editingProgram) {
        await updateProgram(editingProgram.id, payload);
      } else {
        await createProgram(payload);
      }

      setIsModalOpen(false);
      fetchProgramsList();
    } catch (err: any) {
      alert(err?.response?.data?.message || "Gagal menyimpan program");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus program ini?")) return;

    try {
      await deleteProgram(id);
      fetchProgramsList();
    } catch (err: any) {
      alert(err?.response?.data?.message || "Gagal menghapus program");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Program Pelatihan</h1>
          <p className="text-sm text-slate-600">Kelola daftar program pelatihan yang tersedia untuk masyarakat.</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 rounded-xl bg-[#B52C10] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#91210d] transition"
        >
          <Plus size={18} />
          <span>Tambah Program</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
        <input
          type="text"
          placeholder="Cari program..."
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
        <ErrorMessage message={error} retry={fetchProgramsList} />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm text-slate-700">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b">
              <tr>
                <th className="px-6 py-4">Judul Program</th>
                <th className="px-6 py-4">Deskripsi</th>
                <th className="px-6 py-4">Jadwal</th>
                <th className="px-6 py-4">Harga</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {programs.length ? (
                programs.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-semibold text-slate-900">{item.title}</td>
                    <td className="px-6 py-4 max-w-xs truncate text-slate-600">
                      {item.description || "-"}
                    </td>
                    <td className="px-6 py-4 text-xs space-y-1">
                      {item.start_date && (
                        <div>Mulai: {new Date(item.start_date).toLocaleDateString("id-ID")}</div>
                      )}
                      {item.end_date && (
                        <div>Selesai: {new Date(item.end_date).toLocaleDateString("id-ID")}</div>
                      )}
                      {!item.start_date && !item.end_date && <span>-</span>}
                    </td>
                    <td className="px-6 py-4 font-semibold text-emerald-600">
                      Rp {Number(item.price || 0).toLocaleString("id-ID")}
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
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                    Belum ada data program.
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
              {editingProgram ? "Edit Program Pelatihan" : "Tambah Program Pelatihan"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Judul Program *</label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Contoh: Pelatihan Barista & Kopi"
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-[#B52C10] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi</label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Penjelasan singkat mengenai program pelatihan..."
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-[#B52C10] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Mulai</label>
                  <input
                    type="date"
                    value={formStartDate}
                    onChange={(e) => setFormStartDate(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-[#B52C10] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Selesai</label>
                  <input
                    type="date"
                    value={formEndDate}
                    onChange={(e) => setFormEndDate(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-[#B52C10] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Harga (Rp)</label>
                <input
                  type="number"
                  value={formPrice}
                  onChange={(e) => setFormPrice(e.target.value)}
                  placeholder="0"
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-[#B52C10] focus:outline-none"
                />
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
