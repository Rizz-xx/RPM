import { getProduk } from "@/services/produk.service";
import { getGaleri } from "@/services/galeri.service";
import { getPrograms } from "@/services/program.service";
import Hero from "@/components/Hero";
import WhySection from "@/components/WhySection";
import ProductCard from "@/components/ui/ProductCard";
import GalleryGrid from "@/components/ui/GalleryGrid";

export default async function Home() {
  const produk = await getProduk().catch(() => []);
  const galeri = await getGaleri().catch(() => []);
  const programs = await getPrograms().catch(() => []);

  return (
    <main>
      <Hero />
      <WhySection />

      <section className="site-container py-12">
        <div className="section-surface p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="section-title mb-3">Produk Unggulan</p>
              <p className="lead">Produk terbaik dari rumah pelatihan yang menunjukkan kualitas dan kreativitas peserta.</p>
            </div>
            <a href="/produk" className="btn-brand">Semua Produk</a>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(produk || []).slice(0,6).map((p: any) => (
              <ProductCard key={p.id} produk={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="site-container py-12">
        <div className="section-surface p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="section-title mb-3">Galeri</p>
              <p className="lead">Lihat dokumentasi kegiatan pelatihan dan hasil karya dalam galeri kami.</p>
            </div>
            <a href="/galeri" className="btn-brand">Lihat Galeri</a>
          </div>

          <div className="mt-10">
            <GalleryGrid
              items={(galeri || []).slice(0, 8).map((g: any) => ({
                id: g.id,
                url: g.image_url || g.url || "/favicon.ico",
                title: g.title,
              }))}
            />
          </div>
        </div>
      </section>

      <section className="site-container py-12">
        <div className="section-surface p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="section-title mb-3">Program Pelatihan</p>
              <p className="lead">Lihat program pelatihan kami yang dirancang untuk mengembangkan keterampilan dan membuka peluang usaha bagi peserta.</p>
            </div>
            <a href="/program" className="btn-brand">Lihat Program</a>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {programs?.length ? (
              programs.slice(0, 3).map((program: any) => (
                <div key={program.id} className="rounded-3xl bg-slate-50 p-6 border border-slate-200">
                  <h3 className="font-semibold text-xl text-slate-900">{program.title}</h3>
                  <p className="text-slate-600 mt-3 line-clamp-3">{program.description}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-700">
                    {program.start_date && <span>Mulai: {new Date(program.start_date).toLocaleDateString()}</span>}
                    {program.end_date && <span>Selesai: {new Date(program.end_date).toLocaleDateString()}</span>}
                    {program.price != null && <span className="font-semibold">Rp {program.price.toLocaleString('id-ID')}</span>}
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-3xl bg-slate-50 p-8 text-slate-600">Belum ada program pelatihan untuk ditampilkan saat ini.</div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}