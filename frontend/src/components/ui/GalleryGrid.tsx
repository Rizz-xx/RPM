import React from "react";

export default function GalleryGrid({ items }: { items: Array<{ id: string|number; url: string; title?: string }>; }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
      {items.map((it) => (
        <div key={it.id} className="card overflow-hidden">
          <div className="relative h-52 w-full overflow-hidden">
            <img src={it.url} alt={it.title ?? "Foto"} className="w-full h-full object-cover" />
          </div>
          <div className="p-4">
            <p className="text-sm font-semibold text-slate-900">{it.title ?? "Dokumentasi"}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
