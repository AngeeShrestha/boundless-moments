import { useState, useEffect } from 'react';

export default function Messages({ authFetch }) {
  const [messages, setMessages] = useState(null); // null = still loading
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const res = await authFetch("/api/contact");
        if (!res.ok) throw new Error("Failed");
        setMessages(await res.json());
      } catch {
        setError("Could not load messages. Is the backend running?");
        setMessages([]);
      }
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function remove(id) {
    if (!window.confirm("Delete this message?")) return;

    const res = await authFetch(`/api/contact/${id}`, { method: "DELETE" });
    if (res.ok) {
      setMessages(prev => prev.filter(m => m.id !== id));
    } else {
      alert("Could not delete message");
    }
  }

  if (messages === null) return <p className="text-stone-500">Loading messages...</p>;

  return (
    <>
      <h3 className="mb-3 text-xl font-bold">
        Messages {messages.length > 0 && <span className="text-stone-400">({messages.length})</span>}
      </h3>

      {error && <p className="mb-3 text-red-600">{error}</p>}
      {!error && messages.length === 0 && (
        <p className="text-stone-500">No messages yet. They will show up here when visitors use the contact form.</p>
      )}

      <div className="grid gap-4">
        {messages.map(m => (
          <article key={m.id} className="rounded border p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold">{m.name}</p>
                <a
                  href={`mailto:${m.email}?subject=Re: Your message to Boundless Moments`}
                  className="text-sm text-stone-600 underline"
                >
                  {m.email}
                </a>
              </div>
              <p className="text-xs text-stone-400">{new Date(m.date).toLocaleString()}</p>
            </div>

            <p className="mt-4 whitespace-pre-wrap text-stone-700">{m.message}</p>

            <div className="mt-4 flex gap-3">
              <a
                href={`mailto:${m.email}?subject=Re: Your message to Boundless Moments`}
                className="rounded bg-stone-900 px-4 py-1.5 text-sm text-white"
              >
                Reply by email
              </a>
              <button
                onClick={() => remove(m.id)}
                className="rounded border border-red-600 px-4 py-1.5 text-sm text-red-600"
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
