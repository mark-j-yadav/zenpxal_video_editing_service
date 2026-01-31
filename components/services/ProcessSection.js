const steps = [
  "Understand Your Content & Goals",
  "Creative Editing & Animations",
  "Revisions & Feedback",
  "Final Delivery & Optimization",
];

export default function ProcessSection() {
  return (
    <section className="py-24">
      <h2 className="text-4xl font-bold text-center mb-16">
        Our Editing Process
      </h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
        {steps.map((step, i) => (
          <div key={i} className="text-center">
            <div className="text-purple-400 text-3xl font-bold mb-4">
              0{i + 1}
            </div>
            <p className="text-zinc-300">{step}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
