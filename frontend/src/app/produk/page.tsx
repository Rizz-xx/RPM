import { getProduk } from "@/services/produk.service";
import ProductCard from "@/components/ui/ProductCard";

export default async function ProdukPage() {
  const produk = await getProduk().catch(() => []);

  return (
    <main className="site-container py-16">
      <div className="section-surface">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="heading-1 mb-3">Produk Rumah Pelatihan</h1>
            <p className="lead">Temukan berbagai produk hasil pelatihan yang dikembangkan oleh peserta kami. Setiap produk mencerminkan kualitas dan kreativitas.</p>
          </div>
          <a href="/" className="btn-brand">Kembali ke Beranda</a>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(produk || []).length ? (
            (produk || []).map((p: any) => (
              <ProductCard key={p.id} produk={p} />
            ))
          ) : (
            <div className="rounded-3xl bg-slate-50 p-8 text-slate-600">Belum ada produk untuk ditampilkan saat ini.</div>
          )}
        </div>
      </div>
    </main>
  );
}
