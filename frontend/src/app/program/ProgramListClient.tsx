"use client";

import { useState } from "react";
import RegisterModal from "@/components/ui/RegisterModal";

interface ProgramListClientProps {
  programs: any[];
}

export default function ProgramListClient({ programs }: ProgramListClientProps) {
  const [selectedProgram, setSelectedProgram] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenRegister = (program: any) => {
    setSelectedProgram(program);
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {programs?.length ? (
          programs.map((program: any) => (
            <div key={program.id} className="rounded-3xl bg-slate-50 p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <h2 className="heading-2 mb-2">{program.title}</h2>
                <p className="text-slate-600 mb-4 line-clamp-4">{program.description}</p>
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-700 mb-4">
                  {program.start_date && <span>Mulai: {new Date(program.start_date).toLocaleDateString("id-ID")}</span>}
                  {program.end_date && <span>Selesai: {new Date(program.end_date).toLocaleDateString("id-ID")}</span>}
                  {program.price != null && (
                    <span className="font-semibold text-emerald-600">
                      Rp {Number(program.price).toLocaleString("id-ID")}
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => handleOpenRegister(program)}
                  className="w-full sm:w-auto rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Daftar Sekarang
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-3xl bg-slate-50 p-8 text-slate-600">
            Belum ada program pelatihan untuk ditampilkan saat ini.
          </div>
        )}
      </div>

      <RegisterModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        program={selectedProgram}
        programsList={programs}
      />
    </>
  );
}
