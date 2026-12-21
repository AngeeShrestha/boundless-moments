import { useState } from 'react';
import { imgSrc } from '../../config';

// turn a backend gallery record into the shape the site uses
const toItem = data => ({
  id: data._id,
  title: data.title,
  image: imgSrc(data.imageUrl),
  description: 'Gallery item',
  tags: data.category ? data.category.split(',').map(t => t.trim()).filter(Boolean) : []
});

export default function GalleryManager({ items, setItems, authFetch }) {
  // add form
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [inputKey, setInputKey] = useState(0); // changing this key clears the file input
  const [tags, setTags] = useState('');
  const [busy, setBusy] = useState(false);

  // edit form (null when nothing is being edited)
  const [edit, setEdit] = useState(null);
  const [saving, setSaving] = useState(false);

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
      // no Content-Type header: the browser sets it automatically for file uploads
      const res = await authFetch("/api/gallery", { method: "POST", body: formData });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.message || "Could not add item");
        return;
      }

      const data = await res.json();
      setItems(prev => [toItem(data), ...prev]);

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

  function startEdit(it) {
    setEdit({ id: it.id, title: it.title, tags: it.tags.join(', '), file: null });
  }

  async function saveEdit() {
    if (!edit.title.trim()) {
      alert("Title is required");
      return;
    }

    const formData = new FormData();
    formData.append("title", edit.title);
    formData.append("category", edit.tags);
    if (edit.file) formData.append("image", edit.file); // only if a new photo was chosen

    setSaving(true);
    try {
      const res = await authFetch(`/api/gallery/${edit.id}`, { method: "PUT", body: formData });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.message || "Could not save changes");
        return;
      }

      const data = await res.json();
      setItems(prev => prev.map(it => (it.id === edit.id ? toItem(data) : it)));
      setEdit(null);
    } catch {
      alert("Backend not available. Please try later.");
    } finally {
      setSaving(false);
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this item?")) return;

    const res = await authFetch(`/api/gallery/${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems(prev => prev.filter(it => it.id !== id));
      if (edit?.id === id) setEdit(null);
    } else {
      alert("Could not delete item");
    }
  }

  // only items added through the admin panel (string ids) can be edited or deleted
  const manageable = items.filter(it => typeof it.id === 'string');

  return (
    <>
      <h3 className="mb-3 text-xl font-bold">Add a photo</h3>
      <div className="grid gap-3">
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} className="p-3 border border-stone-300 bg-white/70 rounded focus:outline-none focus:border-stone-900" />
        <input
          key={inputKey}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={e => setFile(e.target.files[0] || null)}
          className="p-3 border border-stone-300 bg-white/70 rounded focus:outline-none focus:border-stone-900"
        />
        <input placeholder="Tags (comma separated)" value={tags} onChange={e => setTags(e.target.value)} className="p-3 border border-stone-300 bg-white/70 rounded focus:outline-none focus:border-stone-900" />
        <button onClick={add} disabled={busy} className="bg-green-600 text-white py-2 rounded disabled:opacity-60">
          {busy ? "Uploading..." : "Add Item"}
        </button>
      </div>

      <h3 className="mt-12 mb-3 text-xl font-bold">Your photos</h3>
      {manageable.length === 0 && <p className="text-stone-500">Nothing added yet.</p>}

      <div className="grid gap-3">
        {manageable.map(it =>
          edit?.id === it.id ? (
            /* ---- editing this photo ---- */
            <div key={it.id} className="grid gap-3 rounded border-2 border-stone-900 p-4">
              <div className="flex items-center gap-4">
                <img src={it.image} alt={it.title} className="h-20 w-20 rounded object-cover" />
                <p className="text-sm text-stone-500">
                  Current photo. Choose a new one below only if you want to replace it.
                </p>
              </div>
              <input
                placeholder="Title"
                value={edit.title}
                onChange={e => setEdit({ ...edit, title: e.target.value })}
                className="p-3 border border-stone-300 bg-white/70 rounded focus:outline-none focus:border-stone-900"
              />
              <input
                placeholder="Tags (comma separated)"
                value={edit.tags}
                onChange={e => setEdit({ ...edit, tags: e.target.value })}
                className="p-3 border border-stone-300 bg-white/70 rounded focus:outline-none focus:border-stone-900"
              />
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={e => setEdit({ ...edit, file: e.target.files[0] || null })}
                className="p-3 border border-stone-300 bg-white/70 rounded focus:outline-none focus:border-stone-900"
              />
              <div className="flex gap-3">
                <button
                  onClick={saveEdit}
                  disabled={saving}
                  className="flex-1 rounded bg-stone-900 py-2 text-white disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save changes"}
                </button>
                <button
                  onClick={() => setEdit(null)}
                  disabled={saving}
                  className="flex-1 rounded border py-2"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            /* ---- normal row ---- */
            <div key={it.id} className="flex items-center gap-4 rounded border p-3">
              <img src={it.image} alt={it.title} className="h-16 w-16 rounded object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{it.title}</p>
                <p className="truncate text-sm text-stone-500">
                  {it.tags.length ? it.tags.join(' · ') : 'No tags'}
                </p>
              </div>
              <button onClick={() => startEdit(it)} className="rounded border px-3 py-1 hover:bg-stone-50">
                Edit
              </button>
              <button onClick={() => remove(it.id)} className="rounded bg-red-600 px-3 py-1 text-white">
                Delete
              </button>
            </div>
          )
        )}
      </div>
    </>
  );
}
