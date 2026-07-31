import { getPrograms } from "@/services/program.service";
import ProgramListClient from "./ProgramListClient";

export default async function ProgramPage() {
  const programs = await getPrograms().catch(() => []);

  return (
    <main className="site-container py-16">
      <div className="section-surface">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="heading-1 mb-3">Program Pelatihan</h1>
            <p className="lead">
              Lihat program pelatihan kami yang dirancang untuk mengembangkan keterampilan dan membuka peluang usaha bagi peserta.
            </p>
          </div>
        </div>

        <ProgramListClient programs={programs} />
      </div>
    </main>
  );
}
