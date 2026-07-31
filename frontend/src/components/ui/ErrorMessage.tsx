"use client";

interface ErrorMessageProps {
  message?: string;
  retry?: () => void;
}

export default function ErrorMessage({ message, retry }: ErrorMessageProps) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-6">
      <div className="border-l-4 border-red-500 bg-white p-4 shadow-sm rounded-xl">
        <p className="font-semibold text-red-600">Terjadi kesalahan</p>
        <p className="text-sm text-slate-600 mt-1">
          {message ?? "Tidak dapat memuat data. Silakan coba lagi nanti."}
        </p>
        {retry && (
          <button
            onClick={retry}
            className="mt-3 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
          >
            Coba Lagi
          </button>
        )}
      </div>
    </div>
  );
}
