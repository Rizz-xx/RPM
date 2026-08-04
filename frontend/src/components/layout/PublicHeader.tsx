import Link from "next/link";

export default function PublicHeader() {
  return (
    <header className="bg-white shadow-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-brand flex items-center justify-center text-white font-bold">RP</div>
          <div>
            <Link href="/" className="text-2xl font-bold text-brand">
              Dani Handmade (Rumah Pelatihan)
            </Link>
            <p className="text-sm text-slate-500">Platform informasi pelatihan dan produk</p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-3 text-sm">
          <Link href="/" className="btn-nav">Beranda</Link>
          <Link href="/program" className="btn-nav">Program</Link>
          <Link href="/produk" className="btn-nav">Produk</Link>
          <Link href="/galeri" className="btn-nav">Galeri</Link>
          <Link href="/about" className="btn-nav">Tentang</Link>
        </nav>
      </div>
    </header>
  );
}
