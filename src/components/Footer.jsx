import { Link } from 'react-router-dom';
import Logo from './Logo';
import { galleryLink } from '../data/sections';

const explore = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const services = [
  { label: 'Weddings', tag: 'Wedding' },
  { label: 'Portraits', tag: 'Portrait' },
  { label: 'Commercial', tag: 'Commercial' },
  { label: 'Events', tag: 'Event' },
  { label: 'Product', tag: 'Product' },
];

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: 'h-5 w-5',
};

function Social({ href, label, children }) {
  return (
    <a
      href={href}
      target={href.startsWith('mailto:') ? undefined : '_blank'}
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-stone-300 transition hover:border-white/60 hover:text-white"
    >
      {children}
    </a>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-stone-400">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* brand */}
        <div>
          <Link to="/" className="text-white">
            <Logo />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            A collective of photographers turning fleeting instants into timeless
            stories, one frame at a time.
          </p>
          <div className="mt-6 flex gap-3">
            <Social href="https://instagram.com/" label="Instagram">
              <svg {...iconProps}>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
              </svg>
            </Social>
            <Social href="https://facebook.com/" label="Facebook">
              <svg {...iconProps}>
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </Social>
            <Social href="mailto:hello@boundlessmoments.com" label="Email us">
              <svg {...iconProps}>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </Social>
          </div>
        </div>

        {/* explore */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-white">
            Explore
          </h4>
          <ul className="mt-5 space-y-3 text-sm">
            {explore.map(l => (
              <li key={l.label}>
                <Link to={l.to} className="transition hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* services */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-white">
            What we shoot
          </h4>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map(s => (
              <li key={s.label}>
                <Link
                  to={galleryLink(s.tag)}
                  className="transition hover:text-white"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* contact */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-white">
            Get in touch
          </h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a
                href="mailto:hello@boundlessmoments.com"
                className="transition hover:text-white"
              >
                hello@boundlessmoments.com
              </a>
            </li>
            <li>Kathmandu, Nepal</li>
            <li>Mon – Sat, 9am – 6pm</li>
          </ul>
          <Link
            to="/contact"
            className="mt-6 inline-block rounded-full border border-white/25 px-6 py-2 text-xs font-medium uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-stone-900"
          >
            Book a shoot
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs sm:flex-row">
          <p>
            {/* the © symbol is the quiet way into the admin area */}
            <Link to="/admin" className="cursor-text" aria-label="Copyright">
              ©
            </Link>{' '}
            {year} Boundless Moments. All rights reserved.
          </p>
          <p className="italic">Every frame tells a story.</p>
        </div>
      </div>
    </footer>
  );
}
