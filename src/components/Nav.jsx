import { NavLink } from 'react-router-dom';

export default function Nav() {
  const pages = ['Home', 'Portfolio', 'Gallery', 'About', 'Contact'];

  return (
    <nav className="bg-white/60 backdrop-blur-lg sticky top-0 z-20 shadow-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <NavLink to="/" className="font-extrabold text-2xl text-slate-800">
          Boundless Moments
        </NavLink>

        <div className="space-x-4 text-slate-700 font-medium">
          {pages.map(page => (
            <NavLink
              key={page}
              to={`/${page === 'Home' ? '' : page.toLowerCase()}`}
              className={({ isActive }) =>
                isActive
                  ? "font-bold text-slate-900 border-b-2 border-slate-900 pb-1"
                  : "hover:text-slate-900 transition"
              }
            >
              {page}
            </NavLink>
          ))}
          <NavLink
            to="/admin"
            className="px-3 py-1 bg-slate-900 text-white rounded-lg hover:bg-slate-700 transition"
          >
            Admin
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
