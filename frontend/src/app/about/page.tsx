export default function About() {
  return (
    <main className="site-container py-16">
      <div className="section-surface">
        <h1 className="heading-1 mb-6">Tentang Rumah Pelatihan</h1>
        <p className="lead">Rumah Pelatihan adalah tempat pengembangan keterampilan dan produksi hasil karya peserta. Situs ini menampilkan informasi umum, produk yang dihasilkan, dan dokumentasi kegiatan melalui galeri.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-slate-50 p-6">
            <h2 className="heading-2 mb-3">Visi</h2>
            <p className="text-slate-600">Menjadi pusat pelatihan yang mendorong kreatifitas, kualitas, dan semangat kewirausahaan masyarakat.</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-6">
            <h2 className="heading-2 mb-3">Misi</h2>
            <p className="text-slate-600">Menyediakan pelatihan bermutu, mendokumentasikan proses, serta menampilkan produk hasil pelatihan secara transparan.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
