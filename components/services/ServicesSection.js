const services = [
  "Short-form Video Editing",
  "Instagram Reels Editing",
  "Promotional Ads Videos",
  "Content Creators Editing",
];

export default function ServicesSection() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold mb-12 text-center">
        What We Do
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {services.map((s, i) => (
          <div
            key={i}
            className="p-8 rounded-2xl bg-white/5 backdrop-blur border border-white/10 hover:border-purple-400 transition"
          >
            <h3 className="text-xl font-semibold">{s}</h3>
            <p className="text-zinc-400 mt-3">
              High-retention edits designed to grow brands & creators.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
