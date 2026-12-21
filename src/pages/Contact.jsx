import { useState } from 'react';
import { API } from '../config';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  async function submit(e) {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error("Server error");
      }

      setStatus("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });

    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("Backend not available. Please try later.");
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h2 className="font-display text-4xl font-semibold mb-4">Contact Us</h2>
      <form onSubmit={submit} className="grid gap-4">
        <input required placeholder="Name" value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} className="p-3 border border-stone-300 bg-white/70 rounded focus:outline-none focus:border-stone-900" />
        <input required placeholder="Email" value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })} className="p-3 border border-stone-300 bg-white/70 rounded focus:outline-none focus:border-stone-900" />
        <textarea required placeholder="Message" value={form.message}
          onChange={e => setForm({ ...form, message: e.target.value })} className="p-3 border border-stone-300 bg-white/70 rounded focus:outline-none focus:border-stone-900 h-32" />
        <button className="bg-stone-900 text-white py-2 rounded">Send</button>
        {status && <p className="text-green-600">{status}</p>}
      </form>
    </main>
  );
}
