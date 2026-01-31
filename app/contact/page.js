import ContactForm from "@/components/contact/ContactForm";

export default function ContactPage() {
  return (
    <section className="min-h-screen bg-[#0B0B0F] text-white px-6 py-24">
      <h1 className="text-5xl font-bold text-center mb-6">
        Let’s Build Your Content Engine
      </h1>
      <p className="text-zinc-400 text-center mb-16">
        Tell us about your project — we’ll handle the edits.
      </p>

      <ContactForm />
    </section>
  );
}
