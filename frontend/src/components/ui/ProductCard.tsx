import Link from "next/link";

interface Produk {
  id: string | number;
  name: string;
  image_url?: string;
  thumbnail?: string;
  description?: string;
}

export default function ProductCard({ produk }: { produk: Produk }) {
  const image = produk.image_url || produk.thumbnail;

  return (
    <article className="card hover:-translate-y-1 transition-transform duration-200">
      {image ? (
        <div className="h-52 w-full overflow-hidden">
          <img src={image} alt={produk.name} className="w-full h-full object-cover" />
        </div>
      ) : (
        <div className="h-52 w-full bg-slate-100 flex items-center justify-center text-slate-400">Foto</div>
      )}

      <div className="p-5">
        <h3 className="font-semibold text-xl text-slate-900">{produk.name}</h3>
        <p className="text-sm text-slate-600 mt-3 line-clamp-3">{produk.description}</p>
        <div className="mt-5">
          <Link href={`/produk/${produk.id}`} className="btn-brand text-sm">Lihat detail</Link>
        </div>
      </div>
    </article>
  );
}
