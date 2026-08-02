"use client";

import { useEffect, useState } from "react";
import {
  getGaleri,
  createGaleri,
  updateGaleri,
  deleteGaleri,
  uploadGaleriImage,
  GaleriPayload,
} from "@/services/galeri.service";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { Plus, Edit2, Trash2, Search, Upload } from "lucide-react";

export default function AdminGaleriPage() {
  const [galeriList, setGaleriList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formCaption, setFormCaption] = useState("");
  const [formFilename, setFormFilename] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchGaleriList = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getGaleri({ search });
      setGaleriList(data || []);
    } catch (err: any) {
      console.error(err);
      setError("Gagal memuat data galeri.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGaleriList();
  }, [search]);

  const openCreateModal = () => {
    setEditingItem(null);
    setFormTitle("");
    setFormCaption("");
    setFormFilename("");
    setSelectedFile(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setEditingItem(item);
    setFormTitle(item.title || "");
    setFormCaption(item.caption || "");
    setFormFilename(item.filename || "");
    setSelectedFile(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      let filename = formFilename;

      if (selectedFile) {
        const uploadRes = await uploadGaleriImage(selectedFile);
        if (uploadRes?.filename) {
          filename = uploadRes.filename;
        }
      }

      if (!filename && !editingItem) {
        alert("Pilih file foto galeri untuk diunggah.");
        setSubmitting(false);
        return;
      }

      const payload: GaleriPayload = {
        title: formTitle || undefined,
        filename: filename,
        caption: formCaption || undefined,
      };

      if (editingItem) {
        await updateGaleri(editingItem.id, payload);
      } else {
        await createGaleri(payload);
      }

      setIsModalOpen(false);
      fetchGaleriList();
    } catch (err: any) {
      alert(err?.response?.data?.message || "Gagal menyimpan foto galeri.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus foto galeri ini?")) return;

    try {
      await deleteGaleri(id);
      fetchGaleriList();
    } catch (err: any) {
      alert(err?.response?.data?.message || "Gagal menghapus foto galeri.");
    }
  };

  const getImageUrl = (filename?: string) => {
    if (!filename) return "/favicon.ico";
    if (filename.startsWith("http")) return filename;
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
    return `${baseUrl.replace(/\/$/, "")}/uploads/galeri/${filename}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Galeri Dokumentasi</h1>
          <p className="text-sm text-slate-600">Kelola foto-foto kegiatan dan dokumentasi Rumah Pelatihan.</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 rounded-xl bg-[#B52C10] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#91210d] transition"
        >
          <Plus size={18} />
          <span>Tambah Foto Galeri</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
        <input
          type="text"
          placeholder="Cari dokumentasi..."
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
        <ErrorMessage message={error} retry={fetchGaleriList} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galeriList.length ? (
            galeriList.map((item) => (
              <div key={item.id} className="group relative rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition">
                <div className="aspect-video w-full overflow-hidden bg-slate-100">
                  <img
                    src={getImageUrl(item.filename)}
                    alt={item.title || "Galeri"}
                    className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/favicon.ico";
                    }}
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-slate-900 truncate">
                    {item.title || "Tanpa Judul"}
                  </h3>
                  {item.caption && (
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{item.caption}</p>
                  )}
                  <div className="mt-4 flex justify-end gap-2 border-t pt-3">
                    <button
                      onClick={() => openEditModal(item)}
                      className="p-1.5 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
                      title="Edit"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1.5 text-red-500 hover:text-red-700 rounded-lg hover:bg-red-50"
                      title="Hapus"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full rounded-2xl bg-white p-8 text-center text-slate-500 border border-slate-200">
              Belum ada foto galeri.
            </div>
          )}
        </div>
      )}

      {/* Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl space-y-4">
            <h3 className="text-xl font-bold text-slate-900">
              {editingItem ? "Edit Foto Galeri" : "Tambah Foto Galeri"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Judul / Tema Kegiatan</label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Contoh: Workshop Kewirausahaan 2026"
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-[#B52C10] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Caption / Keterangan</label>
                <textarea
                  rows={3}
                  value={formCaption}
                  onChange={(e) => setFormCaption(e.target.value)}
                  placeholder="Keterangan singkat kegiatan..."
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-[#B52C10] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">File Foto *</label>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                  className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200"
                />
                {formFilename && !selectedFile && (
                  <p className="text-xs text-slate-500 mt-1">File saat ini: {formFilename}</p>
                )}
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