export default function PricingCard({ title, price, features, popular }) {
  return (
    <div className={`p-8 rounded-2xl border ${
      popular ? "border-purple-500 bg-purple-500/10" : "border-white/10 bg-zinc-900"
    }`}>
      {popular && (
        <span className="text-sm text-purple-400 font-semibold">
          Most Popular
        </span>
      )}

      <h3 className="text-2xl font-bold mt-2">{title}</h3>
      <p className="text-4xl mt-4">{price}</p>

      <ul className="mt-6 space-y-3 text-zinc-300">
        {features.map((f, i) => (
          <li key={i}>✔ {f}</li>
        ))}
      </ul>

      <a
        href="/contact"
        className="block mt-8 text-center py-3 rounded-xl bg-white text-black font-semibold"
      >
        Get Started
      </a>
    </div>
  );
}
