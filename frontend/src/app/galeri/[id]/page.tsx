import { getGaleriById } from "@/services/galeri.service";

export default async function GaleriDetail({ params }: { params: { id: string } }) {
  const data = await getGaleriById(params.id).catch(() => null);

  if (!data) return <main className="max-w-4xl mx-auto px-6 py-12">Foto tidak ditemukan.</main>;

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold mb-4">{data.title ?? "Dokumentasi"}</h1>
      <div className="h-[60vh] w-full rounded overflow-hidden">
        <img src={data.image_url || data.url || "/favicon.ico"} alt={data.title ?? "Foto"} className="w-full h-[60vh] object-cover" />
      </div>
      {data.description && <p className="mt-4 text-slate-700">{data.description}</p>}
    </main>
  );
}
