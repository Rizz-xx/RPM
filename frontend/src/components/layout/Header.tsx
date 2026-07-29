"use client";
import { useAuth } from "@/hooks/useAuth";
import { usePathname } from "next/navigation";

export default function Header() {
  const { user } = useAuth();
  const pathname = usePathname();
  const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/program": "Program Pelatihan",
  "/produk": "Produk",
  "/galeri": "Galeri",
  "/users": "Users",
};

const pageTitle = pageTitles[pathname] ?? "Rumah Pelatihan";

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-800">{pageTitle}</h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium text-gray-800">
            {user?.name ?? "Loading..."}
          </p>
          <p className="text-xs text-gray-500">{user?.role ?? "Loading..."}</p>
        </div>

        <div className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center">
          {user?.name?.charAt(0).toUpperCase() ?? "?"}
        </div>

        <div className="text-right">
          <p className="text-sm font-medium text-gray-800">
            {user?.name ?? "Loading..."}
          </p>

          <p className="text-xs text-gray-500">{user?.role ?? "-"}</p>

        </div>
      </div>
    </header>
  );
}
