import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import photoA from '../assets/wedding2.jpg';
import photoB from '../assets/urban1.jpg';
import photoC from '../assets/citypotraits2.jpg';
import { galleryLink } from '../data/sections';

/* =====================================================================
   EDIT YOUR DETAILS HERE
   Everything on this page comes from the lists below. The names, years
   and numbers are placeholders, so replace them with your real story.
   ===================================================================== */

const STATS = [
  { value: '2019', label: 'Founded in Kathmandu' },
  { value: '3', label: 'Photographers' },
  { value: '48 hrs', label: 'Sneak peek delivery' },
  { value: '2–3 wks', label: 'Full gallery delivery' },
];

const STORY = [
  `Boundless Moments began in 2019 with three friends and one shared habit: always being the ones who brought the camera. Weekend walks through the old streets of Kathmandu turned into portrait sessions for friends, and those turned into our first wedding.`,
  `Today we are a small, close team, and we like it that way. You will always know who is behind the camera, we keep our bookings limited so every shoot gets proper attention, and we edit every photo ourselves.`,
  `We are not after stiff poses. We would rather catch the laugh between two photos, the nervous hands before a ceremony, or the light on a street at 6pm, and give you pictures that still feel like that day when you look at them years later.`,
];

const SERVICES = [
  {
    title: 'Weddings & Events',
    tag: 'Wedding',
    blurb: 'From the quiet preparations to the last dance, we stay close and keep out of the way.',
    includes: ['Half-day or full-day coverage', 'Second photographer available', 'Private online gallery to download from'],
  },
  {
    title: 'Portraits',
    tag: 'Portrait',
    blurb: 'Relaxed sessions for individuals, couples and families, in the studio or around the city.',
    includes: ['60 to 90 minute session', 'Help with outfits and locations', '15 fully edited photos included'],
  },
  {
    title: 'Commercial & Product',
    tag: 'Commercial',
    blurb: 'Clean, consistent images for brands, menus, catalogues and online shops.',
    includes: ['Studio or on-location shoots', 'White-background and styled shots', 'Web and print-ready files'],
  },
  {
    title: 'Urban & Street',
    tag: 'Urban',
    blurb: 'Candid city photography and editorial work that captures the character of a place.',
    includes: ['Personal projects and commissions', 'Prints available on request', 'Licensing for publications'],
  },
];

const PROCESS = [
  { title: 'Say hello', text: 'Tell us about your day or project through the contact form. We reply within one working day.' },
  { title: 'Plan together', text: 'A short call or coffee to talk through timing, locations and the moments that matter most to you.' },
  { title: 'The shoot', text: 'We arrive early, set up quietly and let things happen naturally, guiding you only when it helps.' },
  { title: 'Edit & deliver', text: 'A sneak peek within 48 hours, then your full edited gallery in a private online link.' },
];

const TEAM = [
  { name: 'Rijan Shrestha', role: 'Lead photographer · Weddings', bio: 'Started shooting at friends’ weddings and never stopped. Loves golden-hour light and unplanned moments.' },
  { name: 'Angeela Shrestha', role: 'Portraits & editorial', bio: 'Patient behind the lens and good at making camera-shy people relax. Studied visual arts in Kathmandu.' },
  { name: 'Neha Bajracharya', role: 'Commercial & retouching', bio: 'Takes care of product shoots and the final edit, with a sharp eye for colour and detail.' },
];

const KIT = [
  'Full-frame mirrorless camera bodies',
  '35mm and 85mm prime lenses, plus a 24–70mm zoom',
  'Off-camera flash and continuous studio lighting',
  'Adobe Lightroom and Photoshop for editing',
  'Capture One for tethered commercial shoots',
  'Backup memory cards and a second camera at every shoot',
];

const FAQS = [
  { q: 'How far ahead should I book?', a: 'For weddings we recommend 3 to 6 months ahead, especially for the busy season. Portraits and product shoots can often be arranged within a couple of weeks.' },
  { q: 'How long until I get my photos?', a: 'You will get a small sneak peek within 48 hours. The full edited gallery follows in 2 to 3 weeks, depending on the size of the shoot.' },
  { q: 'Do you travel outside Kathmandu?', a: 'Yes. We regularly shoot across Nepal. Travel and accommodation outside the valley are quoted separately.' },
  { q: 'How does booking and payment work?', a: 'A deposit secures your date and the balance is paid after the shoot. We confirm everything in writing before you pay anything.' },
  { q: 'Do I get the original files?', a: 'You get the full-resolution edited photos for print and online use. Unedited originals are not shared, as we only deliver finished work.' },
];

/* ===================================================================== */

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7 },
};

function Eyebrow({ children }) {
  return (
    <p className="mb-3 text-xs font-medium uppercase tracking-[0.35em] text-accent">
      {children}
    </p>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

const initials = name => name.split(' ').map(w => w[0]).join('');

export default function About() {
  return (
    <main>
      {/* ============ INTRO ============ */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <motion.div {...reveal}>
          <Eyebrow>About us</Eyebrow>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] text-stone-900 md:text-6xl">
            A small team with a big love for <em className="font-medium italic">real moments.</em>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone-600">
            We are a photography collective based in Kathmandu, shooting weddings,
            portraits, brands and city life across Nepal and beyond.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className="rounded-full bg-stone-900 px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-stone-700">
              Book a shoot
            </Link>
            <Link to="/portfolio" className="rounded-full border border-stone-400 px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-stone-800 transition hover:bg-stone-900 hover:text-white">
              See our work
            </Link>
          </div>
        </motion.div>

        <motion.div {...reveal} transition={{ duration: 0.8, delay: 0.15 }} className="grid h-[26rem] grid-cols-2 grid-rows-2 gap-4 md:h-[32rem]">
          <img src={photoA} alt="Wedding photograph by Boundless Moments" className="row-span-2 h-full w-full rounded-2xl object-cover shadow-lg" />
          <img src={photoB} alt="Urban street photograph" className="h-full w-full rounded-2xl object-cover shadow-lg" />
          <img src={photoC} alt="City portrait" className="h-full w-full rounded-2xl object-cover shadow-lg" />
        </motion.div>
      </section>

      {/* ============ QUICK FACTS ============ */}
      <section className="mx-auto max-w-7xl px-6">
        <motion.div {...reveal} className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-stone-300/60 md:grid-cols-4">
          {STATS.map(s => (
            <div key={s.label} className="bg-paper px-6 py-8 text-center">
              <p className="font-display text-4xl font-semibold text-stone-900 md:text-5xl">{s.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-stone-500">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ============ OUR STORY ============ */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <motion.div {...reveal}>
          <Eyebrow>Our story</Eyebrow>
          <h2 className="font-display text-4xl font-semibold leading-tight text-stone-900 md:text-5xl">
            It started with a borrowed camera and a lot of walking.
          </h2>
        </motion.div>
        <motion.div {...reveal} transition={{ duration: 0.7, delay: 0.1 }} className="space-y-5 text-lg leading-relaxed text-stone-600">
          {STORY.map((p, i) => <p key={i}>{p}</p>)}
        </motion.div>
      </section>

      {/* ============ WHAT WE SHOOT ============ */}
      <section className="bg-sand py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.header {...reveal} className="mb-12 max-w-xl">
            <Eyebrow>What we shoot</Eyebrow>
            <h2 className="font-display text-4xl font-semibold text-stone-900 md:text-5xl">
              Four things we do really well
            </h2>
          </motion.header>

          <div className="grid gap-6 md:grid-cols-2">
            {SERVICES.map((s, i) => (
              <motion.article
                key={s.title}
                {...reveal}
                transition={{ duration: 0.7, delay: (i % 2) * 0.1 }}
                className="flex flex-col rounded-2xl border border-stone-200 bg-white/70 p-8"
              >
                <h3 className="font-display text-3xl font-semibold text-stone-900">{s.title}</h3>
                <p className="mt-3 text-stone-600">{s.blurb}</p>
                <ul className="mt-5 space-y-2 text-sm text-stone-700">
                  {s.includes.map(item => (
                    <li key={item} className="flex gap-2"><Check />{item}</li>
                  ))}
                </ul>
                <Link to={galleryLink(s.tag)} className="mt-6 self-start border-b border-stone-900 pb-0.5 text-xs font-semibold uppercase tracking-[0.2em] text-stone-900">
                  See {s.tag.toLowerCase()} photos →
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW WE WORK ============ */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <motion.header {...reveal} className="mb-12 max-w-xl">
          <Eyebrow>How we work</Eyebrow>
          <h2 className="font-display text-4xl font-semibold text-stone-900 md:text-5xl">
            From first message to final gallery
          </h2>
        </motion.header>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <motion.div key={p.title} {...reveal} transition={{ duration: 0.7, delay: i * 0.1 }}>
              <p className="font-display text-6xl font-semibold text-accent-soft">0{i + 1}</p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-stone-900">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ TEAM ============ */}
      <section className="bg-sand py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.header {...reveal} className="mb-12 max-w-xl">
            <Eyebrow>The team</Eyebrow>
            <h2 className="font-display text-4xl font-semibold text-stone-900 md:text-5xl">
              The people behind the camera
            </h2>
          </motion.header>

          <div className="grid gap-6 md:grid-cols-3">
            {TEAM.map((m, i) => (
              <motion.article key={m.name} {...reveal} transition={{ duration: 0.7, delay: i * 0.1 }} className="rounded-2xl border border-stone-200 bg-white/70 p-8">
                <div className="font-display flex h-16 w-16 items-center justify-center rounded-full bg-ink text-2xl text-paper">
                  {initials(m.name)}
                </div>
                <h3 className="font-display mt-5 text-2xl font-semibold text-stone-900">{m.name}</h3>
                <p className="text-xs uppercase tracking-[0.18em] text-accent">{m.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-stone-600">{m.bio}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ STYLE & KIT ============ */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:gap-20">
        <motion.div {...reveal}>
          <Eyebrow>Our style</Eyebrow>
          <h2 className="font-display text-4xl font-semibold leading-tight text-stone-900 md:text-5xl">
            Natural light, honest colour, no heavy filters.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-stone-600">
            We edit so your photos look like the day felt: true skin tones, soft
            contrast and a warm, timeless finish that will not look dated in ten years.
          </p>
        </motion.div>

        <motion.div {...reveal} transition={{ duration: 0.7, delay: 0.1 }} className="rounded-2xl border border-stone-200 bg-white/70 p-8">
          <h3 className="font-display text-2xl font-semibold text-stone-900">What is in our kit</h3>
          <ul className="mt-5 space-y-3 text-stone-700">
            {KIT.map(k => (
              <li key={k} className="flex gap-3"><Check />{k}</li>
            ))}
          </ul>
        </motion.div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="bg-sand py-24">
        <div className="mx-auto max-w-3xl px-6">
          <motion.header {...reveal} className="mb-10 text-center">
            <Eyebrow>Good to know</Eyebrow>
            <h2 className="font-display text-4xl font-semibold text-stone-900 md:text-5xl">
              Frequently asked questions
            </h2>
          </motion.header>

          <motion.div {...reveal} className="divide-y divide-stone-300 border-y border-stone-300">
            {FAQS.map(f => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-6 text-lg font-medium text-stone-900">
                  {f.q}
                  <span className="faq-icon text-2xl leading-none text-accent transition-transform duration-300" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-stone-600">{f.a}</p>
              </details>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="px-6 py-28 text-center">
        <motion.div {...reveal}>
          <h2 className="font-display mx-auto max-w-2xl text-5xl font-semibold leading-tight text-stone-900 md:text-6xl">
            Let’s tell your story.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-stone-600">
            Tell us what you have in mind and we will get back to you within one working day.
          </p>
          <Link to="/contact" className="mt-9 inline-block rounded-full bg-stone-900 px-9 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-stone-700">
            Get in touch
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
