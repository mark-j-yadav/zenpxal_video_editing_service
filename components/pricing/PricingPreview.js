export default function PricingPreview() {
  return (
    <section className="py-24 bg-gradient-to-b from-transparent to-black">
      <h2 className="text-4xl font-bold text-center mb-12">
        Simple Pricing
      </h2>

      <div className="flex justify-center gap-8 flex-wrap">
        {[
          { name: "Starter", price: "₹5,999", desc: "10 Reels / Month" },
          { name: "Creator", price: "₹14,999", desc: "30 Reels / Month" },
        ].map((p, i) => (
          <div
            key={i}
            className="w-80 p-8 rounded-2xl bg-zinc-900 border border-white/10"
          >
            <h3 className="text-xl font-bold">{p.name}</h3>
            <p className="text-3xl mt-4">{p.price}</p>
            <p className="text-zinc-400 mt-2">{p.desc}</p>

            <a
              href="/contact"
              className="block mt-6 text-center bg-white text-black py-3 rounded-xl"
            >
              Get This Plan
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
