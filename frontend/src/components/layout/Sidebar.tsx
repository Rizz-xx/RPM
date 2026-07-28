import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-gray-900 text-white p-5">
      <h2 className="text-xl font-bold mb-8">
        RPM Admin
      </h2>

      <nav className="space-y-3">
        <Link 
          href="/dashboard" 
          className="block hover:text-gray-300"
        >
          Dashboard
        </Link>

        <Link 
          href="/programs" 
          className="block hover:text-gray-300"
        >
          Program Pelatihan
        </Link>

        <Link 
          href="/produk" 
          className="block hover:text-gray-300"
        >
          Produk
        </Link>

        <Link 
          href="/galeri" 
          className="block hover:text-gray-300"
        >
          Galeri
        </Link>

        <Link 
          href="/peserta" 
          className="block hover:text-gray-300"
        >
          Peserta
        </Link>

        <Link 
          href="/users" 
          className="block hover:text-gray-300"
        >
          Users
        </Link>
      </nav>
    </aside>
  );
}