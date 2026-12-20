import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import heroMain from '../assets/heromain.jpg';
import heroSide from '../assets/heroside.jpg';

const STORIES = [
  { tag: 'Wedding', label: 'Weddings' },
  { tag: 'Portrait', label: 'Portraits' },
  { tag: 'Urban', label: 'Urban' },
  { tag: 'Product', label: 'Product' },
  { tag: 'Event', label: 'Events' },
  { tag: 'Commercial', label: 'Commercial' },
];

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

export default function Home({ items }) {
  // cover photo + count for each story, taken from whatever is in the gallery
  const stories = STORIES.map(s => {
    const matches = items.filter(i => (i.tags || []).includes(s.tag));
    return { ...s, cover: matches[0]?.image, count: matches.length };
  }).filter(s => s.cover);

  const latest = items.slice(0, 8);

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative flex min-h-screen items-end overflow-hidden bg-slate-950 text-white lg:items-center">
        <motion.img
          src={heroMain}
          alt=""
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 14, ease: 'easeOut' }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/60" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-28 pt-36 lg:py-0">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 text-xs font-medium uppercase tracking-[0.4em] text-white/80"
          >
            Photography Collective
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-display max-w-4xl text-5xl font-semibold leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl"
          >
            Capturing stories <em className="font-medium italic">beyond boundaries.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="mt-8 max-w-md text-base leading-relaxed text-white/80"
          >
            Weddings, portraits, brands and city life, photographed with an eye
            for the moments that don't come twice.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#discover"
              className="rounded-full bg-white px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 transition hover:bg-slate-200"
            >
              Explore the work
            </a>
            <Link
              to="/contact"
              className="rounded-full border border-white/50 px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white/10"
            >
              Book a shoot
            </Link>
          </motion.div>
        </div>

        {/* small framed photo, desktop only */}
        <motion.figure
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="absolute bottom-24 right-10 z-10 hidden w-56 lg:block xl:right-16 xl:w-64"
        >
          <img
            src={heroSide}
            alt="Selected work"
            className="aspect-[3/4] w-full rounded-lg object-cover shadow-2xl ring-1 ring-white/20"
          />
          <figcaption className="mt-3 text-[0.65rem] uppercase tracking-[0.3em] text-white/70">
            Selected work
          </figcaption>
        </motion.figure>

        {/* scroll cue */}
        <a
          href="#discover"
          className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[0.62rem] uppercase tracking-[0.35em] text-white/70 transition hover:text-white"
        >
          Scroll to discover
          <motion.span
            className="block h-10 w-px origin-top bg-white/70"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </a>
      </section>

      {/* ============ DISCOVER BY STORY ============ */}
      <section id="discover" className="mx-auto max-w-7xl scroll-mt-16 px-6 py-24">
        <motion.header
          variants={rise}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="mb-12 max-w-xl"
        >
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.35em] text-slate-500">
            Discover
          </p>
          <h2 className="font-display text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
            Choose a story to explore
          </h2>
          <p className="mt-4 text-slate-600">
            Every shoot has its own mood. Start with the one that speaks to you.
          </p>
        </motion.header>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {stories.map((s, i) => (
            <motion.div
              key={s.tag}
              variants={rise}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.12 }}
            >
              <Link
                to={`/gallery?tag=${s.tag}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-slate-200"
              >
                <img
                  src={s.cover}
                  alt={`${s.label} photography`}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
                  <h3 className="font-display text-3xl font-semibold md:text-4xl">
                    {s.label}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.25em] text-white/75">
                    {s.count} {s.count === 1 ? 'photo' : 'photos'} →
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ LATEST WORK ============ */}
      <section className="bg-stone-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.35em] text-slate-500">
                Latest work
              </p>
              <h2 className="font-display text-4xl font-semibold text-slate-900 md:text-5xl">
                Fresh from the studio
              </h2>
            </div>
            <Link
              to="/gallery"
              className="hidden shrink-0 border-b border-slate-900 pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 sm:block"
            >
              View full gallery →
            </Link>
          </div>

          <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4">
            {latest.map(it => (
              <Link
                key={it.id}
                to="/gallery"
                className="group w-72 shrink-0 snap-start md:w-96"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-xl bg-slate-200">
                  <img
                    src={it.image}
                    alt={it.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="font-display mt-4 text-2xl font-semibold text-slate-900">
                  {it.title}
                </p>
                <p className="text-sm text-slate-500">{(it.tags || []).join(' · ')}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CALL TO ACTION ============ */}
      <section className="bg-white px-6 py-28 text-center">
        <motion.div
          variants={rise}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-slate-500">
            Let's work together
          </p>
          <h2 className="font-display mx-auto max-w-3xl text-5xl font-semibold leading-tight text-slate-900 md:text-6xl">
            Have a story to tell?
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-slate-600">
            Tell us what you have in mind, a wedding, a portrait session, a brand
            shoot, and we'll take it from there.
          </p>
          <Link
            to="/contact"
            className="mt-10 inline-block rounded-full bg-slate-900 px-9 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-slate-700"
          >
            Book a shoot
          </Link>
        </motion.div>
      </section>
    </>
  );
}
