import { ShieldCheck, Package, Image } from "lucide-react";

const features = [
  {
    title: "Informasi transparan",
    description: "Semua detail rumah pelatihan ditampilkan dengan jelas untuk memberikan gambaran lengkap kepada pengunjung.",
    icon: ShieldCheck,
  },
  {
    title: "Produk unggulan",
    description: "Menampilkan hasil karya peserta dalam format yang menarik tanpa perlu transaksi online.",
    icon: Package,
  },
  {
    title: "Galeri dokumentasi",
    description: "Foto-foto kegiatan pelatihan dan hasil produksi dipajang untuk memperlihatkan proses dan kualitas.",
    icon: Image,
  },
];

export default function WhySection() {
  return (
    <section className="site-container py-16">
      <div className="section-surface p-10">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-brand">Kenapa memilih kami</p>
          <h2 className="heading-2 mt-4">Rumah pelatihan yang fokus pada hasil dan dokumentasi</h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-slate-700">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-white text-brand shadow-sm">
                  <Icon size={28} />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
