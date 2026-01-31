"use client";
import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);

    await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    alert("Thanks! We will contact you shortly 🚀");
    setLoading(false);
  }

  return (
    <form onSubmit={submit} className="space-y-5 max-w-xl mx-auto">
      <input placeholder="Name" required
        onChange={e => setForm({ ...form, name: e.target.value })}
        className="w-full p-4 bg-zinc-900 rounded-xl"
      />
      <input placeholder="Email" required
        onChange={e => setForm({ ...form, email: e.target.value })}
        className="w-full p-4 bg-zinc-900 rounded-xl"
      />
      <select
        onChange={e => setForm({ ...form, service: e.target.value })}
        className="w-full p-4 bg-zinc-900 rounded-xl"
      >
        <option>Reels Editing</option>
        <option>Short-form Videos</option>
        <option>Promotion Ads</option>
      </select>
      <textarea placeholder="Message"
        onChange={e => setForm({ ...form, message: e.target.value })}
        className="w-full p-4 bg-zinc-900 rounded-xl"
      />
      <button className="w-full py-4 bg-purple-500 rounded-xl font-bold">
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
