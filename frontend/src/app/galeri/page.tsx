import { getGaleri } from "@/services/galeri.service";
import GalleryGrid from "@/components/ui/GalleryGrid";

export default async function GaleriPage() {
  const galeri = await getGaleri().catch(() => []);

  return (
    <main className="site-container py-16">
      <div className="section-surface">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="heading-1 mb-3">Galeri Dokumentasi</h1>
            <p className="lead">Lihat dokumentasi kegiatan, proses pelatihan, dan hasil karya peserta yang ditampilkan secara visual.</p>
          </div>
          <a href="/" className="btn-brand">Kembali ke Beranda</a>
        </div>

        <div className="mt-12">
          {galeri?.length ? (
            <GalleryGrid
              items={(galeri || []).map((g: any) => ({
                id: g.id,
                url: g.image_url || g.url || "/favicon.ico",
                title: g.title,
              }))}
            />
          ) : (
            <div className="rounded-3xl bg-slate-50 p-8 text-slate-600">Tidak ada foto galeri saat ini.</div>
          )}
        </div>
      </div>
    </main>
  );
}
