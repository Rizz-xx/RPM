import { Lightbulb, Target, Gem } from "lucide-react";

export default function About() {
  return (
    <main className="site-container py-16">
      <section className="section-surface">

        <div className="mx-auto max-w-4xl">
          <h1 className="heading-1 mb-10 text-center">
            Tentang Dani Handmade (Rumah Pelatihan)
          </h1>

          <div className="space-y-6 text-slate-600 leading-8">
            <p>
              Dani Handmade (Rumah Pelatihan) merupakan pusat pengembangan keterampilan yang
              berfokus pada peningkatan kompetensi masyarakat melalui berbagai
              program pelatihan, pendampingan, dan pengembangan produk hasil
              karya peserta.
            </p>

            <p>
              Kami menghadirkan pelatihan yang aplikatif dengan dukungan
              instruktur berpengalaman serta materi yang disesuaikan dengan
              kebutuhan dunia kerja dan kewirausahaan.
            </p>

            <p>
              Selain menjadi tempat belajar, Rumah Pelatihan juga menjadi media
              untuk memperkenalkan berbagai produk hasil karya peserta dan
              mendokumentasikan seluruh kegiatan pelatihan melalui galeri yang
              dapat diakses masyarakat.
            </p>

            <p>
              Dengan semangat kolaborasi, kami terus mendorong terciptanya SDM
              yang kreatif, mandiri, produktif, dan siap bersaing.
            </p>

            <div className="pt-4">
              <h3 className="text-xl font-bold text-slate-800">
                "Dani Handmade (Rumah Pelatihan) berkomitmen untuk membangun masyarakat yang kreatif, kompeten, dan berdaya saing melalui pendidikan dan pengembangan keterampilan."
              </h3>

              <p className="font-semibold text-primary mt-2">
                Bersama membangun masyarakat yang kreatif, kompeten, dan
                berdaya saing.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          <div className="rounded-3xl border bg-white p-8 shadow-sm">
            <Lightbulb
              size={48}
              className="mx-auto text-primary"
            />

            <h2 className="mt-5 text-center text-2xl font-bold text-primary">
              VISI
            </h2>

            <p className="mt-6 text-center text-slate-600 leading-8">
              Menjadi pusat pelatihan terpercaya dalam meningkatkan kompetensi,
              kreativitas, dan kemandirian masyarakat melalui pendidikan dan
              pengembangan keterampilan.
            </p>
          </div>

          <div className="rounded-3xl border bg-white p-8 shadow-sm">
            <Target
              size={48}
              className="mx-auto text-primary"
            />

            <h2 className="mt-5 text-center text-2xl font-bold text-primary">
              MISI
            </h2>

            <ul className="mt-6 space-y-3 list-disc pl-5 text-slate-600">
              <li>Menyelenggarakan program pelatihan yang berkualitas.</li>
              <li>Meningkatkan keterampilan peserta secara berkelanjutan.</li>
              <li>Mendorong lahirnya produk kreatif hasil pelatihan.</li>
              <li>Mendokumentasikan seluruh kegiatan secara transparan.</li>
            </ul>
          </div>

          <div className="rounded-3xl border bg-white p-8 shadow-sm">
            <Gem
              size={48}
              className="mx-auto text-primary"
            />

            <h2 className="mt-5 text-center text-2xl font-bold text-primary">
              NILAI
            </h2>

            <ul className="mt-6 space-y-3 list-disc pl-5 text-slate-600">
              <li>Profesional</li>
              <li>Integritas</li>
              <li>Kolaboratif</li>
              <li>Inovatif</li>
              <li>Berorientasi Hasil</li>
            </ul>
          </div>

        </div>

      </section>
    </main>
  );
}