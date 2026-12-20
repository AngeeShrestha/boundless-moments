import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API, imgSrc } from '../config';
import Login from './Login';

function AdminPanel({ items, setItems, onLogout }) {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [inputKey, setInputKey] = useState(0); // changing this key clears the file input
  const [tags, setTags] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function add() {
    if (!title || !file) {
      alert("Title and image are required");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", tags);
    formData.append("image", file);

    setBusy(true);
    try {
      const res = await fetch(`${API}/api/gallery`, {
        method: "POST",
        // no Content-Type here: the browser sets it automatically for file uploads
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: formData
      });

      if (res.status === 401 || res.status === 403) { onLogout(); return; }
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.message || "Could not add item");
        return;
      }

      const data = await res.json();
      setItems(prev => [{
        id: data._id,
        title: data.title,
        image: imgSrc(data.imageUrl),
        description: 'New project',
        tags: data.category ? data.category.split(',').map(t => t.trim()) : []
      }, ...prev]);

      setTitle('');
      setTags('');
      setFile(null);
      setInputKey(k => k + 1);
    } catch {
      alert("Backend not available. Please try later.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this item?")) return;

    const res = await fetch(`${API}/api/gallery/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });

    if (res.status === 401 || res.status === 403) { onLogout(); return; }
    if (res.ok) {
      setItems(prev => prev.filter(it => it.id !== id));
    } else {
      alert("Could not delete item");
    }
  }

  // only items added through the admin panel (string ids) can be deleted
  const deletable = items.filter(it => typeof it.id === 'string');

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-4">Admin Panel</h2>
      <div className="grid gap-3">
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} className="p-3 border rounded" />
        <input
          key={inputKey}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={e => setFile(e.target.files[0] || null)}
          className="p-3 border rounded"
        />
        <input placeholder="Tags (comma separated)" value={tags} onChange={e => setTags(e.target.value)} className="p-3 border rounded" />
        <button onClick={add} disabled={busy} className="bg-green-600 text-white py-2 rounded disabled:opacity-60">
          {busy ? "Uploading..." : "Add Item"}
        </button>
        <button onClick={() => navigate('/')} className="border py-2 rounded">Exit</button>
        <button onClick={onLogout} className="border border-red-600 text-red-600 py-2 rounded">Logout</button>
      </div>

      <h3 className="text-xl font-bold mt-10 mb-3">Added Items</h3>
      {deletable.length === 0 && <p className="text-slate-500">Nothing added yet.</p>}
      <div className="grid gap-3">
        {deletable.map(it => (
          <div key={it.id} className="flex items-center gap-4 border rounded p-3">
            <img src={it.image} alt={it.title} className="w-16 h-16 object-cover rounded" />
            <span className="flex-1 font-medium">{it.title}</span>
            <button onClick={() => remove(it.id)} className="bg-red-600 text-white px-3 py-1 rounded">
              Delete
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

// Shows the login form until there is a token, then the admin panel
export default function Admin({ items, setItems }) {
  const [token, setToken] = useState(localStorage.getItem("token"));

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
  }

  if (!token) return <Login onLogin={setToken} />;
  return <AdminPanel items={items} setItems={setItems} onLogout={logout} />;
}
