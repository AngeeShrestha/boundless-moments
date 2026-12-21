import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';

const pages = ['Home', 'Portfolio', 'Gallery', 'About', 'Contact'];
const pathFor = page => `/${page === 'Home' ? '' : page.toLowerCase()}`;

export default function Nav() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close the mobile menu whenever the page changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // transparent over the home hero, solid everywhere else (and once you scroll)
  const solid = !isHome || scrolled || menuOpen;

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${
        solid
          ? 'bg-paper-glass text-stone-800 shadow-sm backdrop-blur-lg'
          : 'bg-transparent text-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <NavLink to="/" aria-label="Boundless Moments home">
          <Logo />
        </NavLink>

        {/* desktop links */}
        <div className="hidden items-center gap-9 text-[0.78rem] font-medium uppercase tracking-[0.2em] md:flex">
          {pages.map(page => (
            <NavLink
              key={page}
              to={pathFor(page)}
              end={page === 'Home'}
              className={({ isActive }) =>
                isActive
                  ? 'border-b border-current pb-1'
                  : 'pb-1 opacity-75 transition hover:opacity-100'
              }
            >
              {page}
            </NavLink>
          ))}
        </div>

        {/* mobile menu button */}
        <button
          type="button"
          className="md:hidden"
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-7 w-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* mobile menu panel */}
      {menuOpen && (
        <div className="border-t border-stone-200 bg-paper text-stone-800 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {pages.map(page => (
              <NavLink
                key={page}
                to={pathFor(page)}
                end={page === 'Home'}
                className={({ isActive }) =>
                  `py-3 text-sm font-medium uppercase tracking-[0.2em] ${
                    isActive ? 'text-stone-900' : 'text-stone-500'
                  }`
                }
              >
                {page}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
