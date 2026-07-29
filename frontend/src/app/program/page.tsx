import { getPrograms } from "@/services/program.service";

export default async function ProgramPage() {
  const programs = await getPrograms().catch(() => []);

  return (
    <main className="site-container py-16">
      <div className="section-surface">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="heading-1 mb-3">Program Pelatihan</h1>
            <p className="lead">Lihat program pelatihan kami yang dirancang untuk mengembangkan keterampilan dan membuka peluang usaha bagi peserta.</p>
          </div>
          <a href="/" className="btn-brand">Kembali ke Beranda</a>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {programs?.length ? (
            programs.map((program: any) => (
              <div key={program.id} className="rounded-3xl bg-slate-50 p-6 border border-slate-200">
                <h2 className="heading-2 mb-2">{program.title}</h2>
                <p className="text-slate-600 mb-4 line-clamp-4">{program.description}</p>
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-700">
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
    </main>
  );
}
