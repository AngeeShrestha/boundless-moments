import { useState } from 'react';
import { API } from '../config';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(`${API}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }
      localStorage.setItem("token", data.token);
      onLogin(data.token);
    } catch {
      setError("Backend not available. Please try later.");
    }
  }

  return (
    <main className="max-w-md mx-auto px-6 py-16">
      <h2 className="font-display text-4xl font-semibold mb-4">Admin Login</h2>
      <form onSubmit={submit} className="grid gap-4">
        <input required placeholder="Username" value={username}
          onChange={e => setUsername(e.target.value)} className="p-3 border border-stone-300 bg-white/70 rounded focus:outline-none focus:border-stone-900" />
        <input required type="password" placeholder="Password" value={password}
          onChange={e => setPassword(e.target.value)} className="p-3 border border-stone-300 bg-white/70 rounded focus:outline-none focus:border-stone-900" />
        <button className="bg-stone-900 text-white py-2 rounded">Login</button>
        {error && <p className="text-red-600">{error}</p>}
      </form>
    </main>
  );
}
