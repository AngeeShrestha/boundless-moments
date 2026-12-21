import { useState, useEffect, useMemo, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { groupIntoSections } from '../data/sections';

export default function Gallery({ items }) {
  const { hash } = useLocation();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  // photos grouped into sections (no filter buttons: the sections reveal as you scroll)
  const sections = useMemo(() => groupIntoSections(items), [items]);

  // one flat list in display order, so the lightbox can swipe through everything
  const ordered = useMemo(() => sections.flatMap(s => s.items), [sections]);
  const starts = useMemo(() => {
    let n = 0;
    return sections.map(s => {
      const start = n;
      n += s.items.length;
      return start;
    });
  }, [sections]);

  // links like /gallery#wedding scroll straight to that section
  const mountedAt = useRef(performance.now());
  useEffect(() => {
    if (!hash) return;
    // when arriving from another page, wait for the page transition to finish
    const wait = Math.max(0, 450 - (performance.now() - mountedAt.current));
    const timer = setTimeout(() => {
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, wait);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <header className="mb-4 max-w-2xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.35em] text-accent">
          Gallery
        </p>
        <h2 className="font-display text-5xl font-semibold leading-tight text-stone-900 md:text-6xl">
          Every story, in one place
        </h2>
        <p className="mt-5 text-lg text-stone-600">
          Keep scrolling to move through our work, or tap any photo to view it full size.
        </p>
      </header>

      {sections.map((section, si) => (
        <section key={section.key} id={section.key} className="scroll-mt-24 pt-16">
          <motion.header
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 border-b border-stone-300 pb-5"
          >
            <div>
              <h3 className="font-display text-4xl font-semibold text-stone-900 md:text-5xl">
                {section.label}
              </h3>
              {section.blurb && <p className="mt-2 text-stone-600">{section.blurb}</p>}
            </div>
            <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
              {section.items.length} {section.items.length === 1 ? 'photo' : 'photos'}
            </p>
          </motion.header>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {section.items.map((it, i) => (
              <motion.button
                key={it.id}
                type="button"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
                onClick={() => { setIndex(starts[si] + i); setOpen(true); }}
                className="group block overflow-hidden rounded-xl bg-stone-200 shadow"
                aria-label={`Open photo: ${it.title}`}
              >
                <img
                  src={it.image}
                  alt={it.title}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </motion.button>
            ))}
          </div>
        </section>
      ))}

      {open && (
        <Lightbox
          open={open}
          close={() => setOpen(false)}
          index={index}
          slides={ordered.map(it => ({ src: it.image, alt: it.title }))}
        />
      )}
    </main>
  );
}
