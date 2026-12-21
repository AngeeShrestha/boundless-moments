import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

export default function Gallery({ items }) {
  // the selected tag lives in the URL (/gallery?tag=Wedding), so links from the
  // home page and footer work, and a filtered view can be shared
  const [searchParams, setSearchParams] = useSearchParams();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const tags = ['All', ...new Set(items.flatMap(i => i.tags || []))];
  const wanted = searchParams.get('tag') || 'All';
  const activeFilter = tags.includes(wanted) ? wanted : 'All';
  const filtered =
    activeFilter === 'All'
      ? items
      : items.filter(i => (i.tags || []).includes(activeFilter));

  function choose(tag) {
    setSearchParams(tag === 'All' ? {} : { tag });
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="font-display text-5xl font-semibold mb-8">Gallery</h2>

      <div className="mb-8 flex flex-wrap gap-3">
        {tags.map(t => (
          <button
            key={t}
            onClick={() => choose(t)}
            className={
              activeFilter === t
                ? "bg-stone-900 text-white px-4 py-2 rounded-full"
                : "bg-sand px-4 py-2 rounded-full hover:bg-stone-200 transition"
            }
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((it, idx) => (
          <div
            key={it.id}
            onClick={() => { setIndex(idx); setOpen(true); }}
            className="cursor-pointer overflow-hidden rounded-2xl shadow"
          >
            <img
              src={it.image}
              alt={it.title}
              className="h-64 w-full object-cover transition duration-500 hover:scale-105"
            />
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
