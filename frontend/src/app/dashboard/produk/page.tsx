"use client";

import { useEffect, useState } from "react";
import {
  getProduk,
  createProduk,
  updateProduk,
  deleteProduk,
  uploadProdukImage,
  ProdukPayload,
} from "@/services/produk.service";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { Plus, Edit2, Trash2, Search, Upload } from "lucide-react";

export default function AdminProdukPage() {
  const [produkList, setProdukList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [formName, setFormName] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formPrice, setFormPrice] = useState("");
  const [formImage, setFormImage] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchProdukList = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getProduk({ search });
      setProdukList(data || []);
    } catch (err: any) {
      console.error(err);
      setError("Gagal memuat data produk.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProdukList();
  }, [search]);

  const openCreateModal = () => {
    setEditingItem(null);
    setFormName("");
    setFormDescription("");
    setFormPrice("");
    setFormImage("");
    setSelectedFile(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setEditingItem(item);
    setFormName(item.name || "");
    setFormDescription(item.description || "");
    setFormPrice(item.price ? String(item.price) : "");
    setFormImage(item.image || "");
    setSelectedFile(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    try {
      setSubmitting(true);
      let imageName = formImage;

      if (selectedFile) {
        const uploadRes = await uploadProdukImage(selectedFile);
        if (uploadRes?.filename) {
          imageName = uploadRes.filename;
        }
      }

      const payload: ProdukPayload = {
        name: formName,
        description: formDescription || undefined,
        price: formPrice ? Number(formPrice) : 0,
        image: imageName || undefined,
      };

      if (editingItem) {
        await updateProduk(editingItem.id, payload);
      } else {
        await createProduk(payload);
      }

      setIsModalOpen(false);
      fetchProdukList();
    } catch (err: any) {
      alert(err?.response?.data?.message || "Gagal menyimpan produk.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus produk ini?")) return;

    try {
      await deleteProduk(id);
      fetchProdukList();
    } catch (err: any) {
      alert(err?.response?.data?.message || "Gagal menghapus produk.");
    }
  };

  const getImageUrl = (img?: string) => {
    if (!img) return "/favicon.ico";
    if (img.startsWith("http")) return img;
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
    return `${baseUrl.replace(/\/$/, "")}/uploads/produk/${img}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Produk</h1>
          <p className="text-sm text-slate-600">Kelola katalog produk hasil karya peserta Rumah Pelatihan.</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 rounded-xl bg-[#B52C10] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#91210d] transition"
        >
          <Plus size={18} />
          <span>Tambah Produk</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
        <input
          type="text"
          placeholder="Cari produk..."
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
        <ErrorMessage message={error} retry={fetchProdukList} />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm text-slate-700">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b">
              <tr>
                <th className="px-6 py-4">Gambar</th>
                <th className="px-6 py-4">Nama Produk</th>
                <th className="px-6 py-4">Deskripsi</th>
                <th className="px-6 py-4">Harga</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {produkList.length ? (
                produkList.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <img
                        src={getImageUrl(item.image)}
                        alt={item.name}
                        className="h-12 w-12 rounded-lg object-cover border border-slate-200 bg-slate-100"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/favicon.ico";
                        }}
                      />
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-900">{item.name}</td>
                    <td className="px-6 py-4 max-w-xs truncate text-slate-600">
                      {item.description || "-"}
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
                    Belum ada data produk.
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
              {editingItem ? "Edit Produk" : "Tambah Produk Baru"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Produk *</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Contoh: Kopi Bubuk Arabika 250g"
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-[#B52C10] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi</label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Deskripsi singkat produk..."
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm focus:border-[#B52C10] focus:outline-none"
                />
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

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Gambar Produk</label>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                  className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200"
                />
                {formImage && !selectedFile && (
                  <p className="text-xs text-slate-500 mt-1">Gambar saat ini: {formImage}</p>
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