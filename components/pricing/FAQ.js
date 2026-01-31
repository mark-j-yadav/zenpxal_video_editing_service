const faqs = [
  {
    q: "How fast is delivery?",
    a: "Usually within 24–48 hours depending on complexity.",
  },
  {
    q: "Do you provide revisions?",
    a: "Yes, revisions are included in all plans.",
  },
  {
    q: "Can I get a custom plan?",
    a: "Absolutely — contact us for a tailored plan.",
  },
];

export default function FAQ() {
  return (
    <section className="py-24 max-w-4xl mx-auto px-6">
      <h2 className="text-4xl font-bold text-center mb-12">
        Frequently Asked Questions
      </h2>

      <div className="space-y-6">
        {faqs.map((f, i) => (
          <div key={i} className="bg-white/5 p-6 rounded-xl">
            <h4 className="font-semibold">{f.q}</h4>
            <p className="text-zinc-400 mt-2">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
