export default function Footer() {
  return (
    <footer className="mt-16 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="font-semibold">Dani Handmade (Rumah Pelatihan)</p>
          <p className="text-sm text-slate-300 mt-1">Informasi, produk, dan dokumentasi pelatihan peserta.</p>
        </div>
        <div className="text-sm text-slate-400">© {new Date().getFullYear()} Rumah Pelatihan</div>
      </div>
    </footer>
  );
}
