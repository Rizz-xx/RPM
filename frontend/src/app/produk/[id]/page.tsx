import { getProdukById } from "@/services/produk.service";

export default async function ProdukDetail({ params }: { params: { id: string } }) {
  const data = await getProdukById(params.id).catch(() => null);

  if (!data) {
    return <main className="max-w-4xl mx-auto px-6 py-12">Produk tidak ditemukan.</main>;
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-4">{data.name}</h1>
      {data.image_url && (
        <div className="h-64 w-full mb-6 overflow-hidden rounded">
          <img src={data.image_url} alt={data.name} className="w-full h-64 object-cover rounded" />
        </div>
      )}

      <div className="prose max-w-none">{data.description}</div>
    </main>
  );
}
