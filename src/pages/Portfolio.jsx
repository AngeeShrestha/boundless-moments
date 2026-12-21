import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { galleryLink, sectionLabel } from '../data/sections';

export default function Portfolio({ projects }) {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <header className="mb-16 max-w-2xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.35em] text-accent">
          Portfolio
        </p>
        <h2 className="font-display text-5xl font-semibold leading-tight text-stone-900 md:text-6xl">
          Featured projects
        </h2>
        <p className="mt-5 text-lg text-stone-600">
          A closer look at the kind of work we love making. For every photo we
          have taken, head over to the gallery.
        </p>
      </header>

      <div className="space-y-20 md:space-y-28">
        {projects.map((p, i) => (
          <motion.article
            key={p.key}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
          >
            <Link
              to={galleryLink(p.category)}
              className={`group block overflow-hidden rounded-2xl bg-stone-200 shadow-lg ${
                i % 2 ? 'lg:order-2' : ''
              }`}
              aria-label={`See more ${sectionLabel(p.category)} photos`}
            >
              <img
                src={p.image}
                alt={p.title}
                className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </Link>

            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-accent">
                {String(i + 1).padStart(2, '0')} · {sectionLabel(p.category)}
              </p>
              <h3 className="font-display text-4xl font-semibold leading-tight text-stone-900 md:text-5xl">
                {p.title}
              </h3>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone-600">
                {p.description}
              </p>
              <Link
                to={galleryLink(p.category)}
                className="mt-8 inline-block border-b border-stone-900 pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-stone-900"
              >
                See more {sectionLabel(p.category).toLowerCase()} →
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </main>
  );
}
