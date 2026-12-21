import { useState } from 'react';
import { sectionLabel } from '../../data/sections';

const MAX_TITLE = 80;
const MAX_DESC = 300;

export default function PortfolioManager({ projects, setOverrides, authFetch }) {
  const [edit, setEdit] = useState(null); // { key, title, description } or null
  const [saving, setSaving] = useState(false);

  async function save() {
    const title = edit.title.trim();
    const description = edit.description.trim();
    if (!title || !description) {
      alert("Title and description are required");
      return;
    }

    setSaving(true);
    try {
      const res = await authFetch(`/api/portfolio/${edit.key}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description })
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.message || "Could not save changes");
        return;
      }
      setOverrides(prev => ({ ...prev, [edit.key]: { title, description } }));
      setEdit(null);
    } catch {
      alert("Backend not available. Please try later.");
    } finally {
      setSaving(false);
    }
  }

  async function reset(p) {
    if (!window.confirm(`Go back to the original text for "${p.title}"?`)) return;
    try {
      const res = await authFetch(`/api/portfolio/${p.key}`, { method: "DELETE" });
      if (res.ok) {
        setOverrides(prev => {
          const next = { ...prev };
          delete next[p.key];
          return next;
        });
        if (edit?.key === p.key) setEdit(null);
      } else {
        alert("Could not reset this project");
      }
    } catch {
      alert("Backend not available. Please try later.");
    }
  }

  return (
    <>
      <h3 className="mb-2 text-xl font-bold">Portfolio projects</h3>
      <p className="mb-6 text-stone-600">
        These are the featured projects on the Portfolio page. Edit a title or description and
        it stays exactly as you wrote it until you change it again. Photos you add to the gallery
        never appear here.
      </p>

      <div className="grid gap-3">
        {projects.map(p =>
          edit?.key === p.key ? (
            /* ---- editing this project ---- */
            <div key={p.key} className="grid gap-3 rounded border-2 border-stone-900 p-4">
              <div className="flex items-center gap-4">
                <img src={p.image} alt={p.title} className="h-20 w-28 rounded object-cover" />
                <p className="text-sm text-stone-500">{sectionLabel(p.category)} project</p>
              </div>

              <label className="grid gap-1 text-sm font-medium">
                Title
                <input
                  value={edit.title}
                  maxLength={MAX_TITLE}
                  onChange={e => setEdit({ ...edit, title: e.target.value })}
                  className="p-3 border border-stone-300 bg-white/70 rounded font-normal focus:outline-none focus:border-stone-900"
                />
              </label>

              <label className="grid gap-1 text-sm font-medium">
                Description
                <textarea
                  rows={4}
                  value={edit.description}
                  maxLength={MAX_DESC}
                  onChange={e => setEdit({ ...edit, description: e.target.value })}
                  className="p-3 border border-stone-300 bg-white/70 rounded font-normal focus:outline-none focus:border-stone-900"
                />
                <span className="text-xs font-normal text-stone-500">
                  {edit.description.length}/{MAX_DESC} characters
                </span>
              </label>

              <div className="flex gap-3">
                <button
                  onClick={save}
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
            <div key={p.key} className="flex flex-wrap items-start gap-4 rounded border p-4 sm:flex-nowrap">
              <img src={p.image} alt={p.title} className="h-20 w-28 shrink-0 rounded object-cover" />
              <div className="min-w-0 flex-1">
                <p className="font-medium">
                  {p.title}{' '}
                  {p.edited && (
                    <span className="ml-1 rounded-full bg-sand px-2 py-0.5 text-xs font-normal text-stone-600">
                      edited
                    </span>
                  )}
                </p>
                <p className="mt-1 text-sm text-stone-600">{p.description}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  onClick={() => setEdit({ key: p.key, title: p.title, description: p.description })}
                  className="rounded border px-3 py-1 hover:bg-stone-50"
                >
                  Edit
                </button>
                {p.edited && (
                  <button
                    onClick={() => reset(p)}
                    className="rounded border border-stone-400 px-3 py-1 text-stone-600 hover:bg-stone-50"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          )
        )}
      </div>
    </>
  );
}
