import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

export default function Gallery({ items }) {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const tags = ['All', ...new Set(items.flatMap(i => i.tags || []))];
  const filtered = filter === 'All' ? items : items.filter(i => i.tags.includes(filter));

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-4xl font-bold mb-8">Gallery</h2>

      <div className="mb-8 flex flex-wrap gap-3">
        {tags.map(t => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={
              filter === t
                ? "bg-slate-900 text-white px-4 py-2 rounded-full"
                : "bg-slate-100 px-4 py-2 rounded-full"
            }
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((it, idx) => (
          <div key={it.id} onClick={() => { setIndex(idx); setOpen(true); }}>
            <img src={it.image} alt={it.title} className="h-64 w-full object-cover rounded-2xl shadow" />
          </div>
        ))}
      </div>

      {open && (
        <Lightbox
          open={open}
          close={() => setOpen(false)}
          index={index}
          slides={filtered.map(it => ({ src: it.image }))}
        />
      )}
    </main>
  );
}
