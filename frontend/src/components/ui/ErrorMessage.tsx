"use client";
export default function ErrorMessage({ message }: { message?: string }) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-6">
      <div className="border-l-4" style={{ borderColor: "var(--brand)" }}>
        <div className="bg-white p-4 shadow-sm rounded">
          <p className="font-semibold text-brand">Terjadi kesalahan</p>
          <p className="text-sm text-slate-600 mt-1">{message ?? "Tidak dapat memuat data. Silakan coba lagi nanti."}</p>
        </div>
      </div>
    </div>
  );
}
