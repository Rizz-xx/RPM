export default function Navbar() {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold">
        Dashboard Admin RPM
      </h1>

      <div className="flex items-center gap-4">
        <span>
          Admin
        </span>

        <button className="px-3 py-1 bg-gray-900 text-white rounded">
          Logout
        </button>
      </div>
    </header>
  );
}