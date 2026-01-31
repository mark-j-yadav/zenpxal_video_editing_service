async function getLeadsCount() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/admin/leads`, {
    cache: "no-store",
  });
  const leads = await res.json();
  return leads.length;
}

export default async function AdminDashboard() {
  const count = await getLeadsCount();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="bg-zinc-900 p-6 rounded-xl">
        <p>Total Leads</p>
        <h2 className="text-4xl font-bold">{count}</h2>
      </div>
    </div>
  );
}
