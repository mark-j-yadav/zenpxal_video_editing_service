export default function ServiceCard({ title, desc }) {
  return (
    <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-400 transition">
      <h3 className="text-2xl font-semibold">{title}</h3>
      <p className="text-zinc-400 mt-4">{desc}</p>
    </div>
  );
}
