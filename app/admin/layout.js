export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-black text-white flex">
      <aside className="w-64 p-6 border-r border-zinc-800">
        <h2 className="text-xl font-bold">Zenpexal Admin</h2>
        <nav className="mt-6 space-y-3">
          <a href="/admin">Dashboard</a>
          <a href="/admin/leads">Leads</a>
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
