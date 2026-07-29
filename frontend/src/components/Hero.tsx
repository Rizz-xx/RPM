export default function Hero() {
  return (
    <section className="hero-shadow text-white py-24">
      <div className="site-container grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-white/80 mb-4">Rumah Pelatihan</p>
          <h2 className="heading-1">Membangun kreatifitas dan produk hasil pelatihan</h2>
          <p className="lead mt-6">Kami menampilkan informasi tentang rumah pelatihan, produk unggulan hasil karya peserta, dan dokumentasi kegiatan melalui galeri yang mudah diakses.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/produk" className="btn-brand">Lihat Produk</a>
            <a href="/galeri" className="text-sm font-semibold text-white/90 underline underline-offset-4">Jelajahi Galeri</a>
          </div>
        </div>

        <div className="rounded-[2rem] overflow-hidden bg-white/10 p-6 shadow-2xl backdrop-blur-sm border border-white/10">
          <div className="grid gap-4">
            <div className="rounded-3xl bg-white p-6 text-slate-900">
              <p className="text-sm uppercase tracking-[0.3em] text-brand">Tentang kami</p>
              <p className="mt-3 text-sm text-slate-700">Berfokus pada pelatihan, dokumentasi, dan produk kreatif untuk mendukung pengembangan peserta.</p>
            </div>
            <div className="rounded-3xl bg-white p-6 text-slate-900">
              <p className="text-sm uppercase tracking-[0.3em] text-brand">Galeri</p>
              <p className="mt-3 text-sm text-slate-700">Foto kegiatan dan hasil produksi yang menunjukkan proses pelatihan kami.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
