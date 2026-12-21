import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API } from '../config';
import Login from './Login';
import GalleryManager from './admin/GalleryManager';
import PortfolioManager from './admin/PortfolioManager';
import Messages from './admin/Messages';

function AdminPanel({ items, setItems, portfolio, onLogout }) {
  const [tab, setTab] = useState('gallery');
  const navigate = useNavigate();

  // fetch helper that adds the login token and logs you out if it has expired
  async function authFetch(path, options = {}) {
    const res = await fetch(`${API}${path}`, {
      ...options,
      headers: {
        ...(options.headers || {}),
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });
    if (res.status === 401 || res.status === 403) onLogout();
    return res;
  }

  const tabClass = active =>
    active
      ? "border-b-2 border-stone-900 pb-2 font-semibold text-stone-900"
      : "pb-2 text-stone-500 hover:text-stone-900 transition";

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-4xl font-semibold">Admin Panel</h2>
        <div className="flex gap-3">
          <button onClick={() => navigate('/')} className="border px-4 py-2 rounded">
            Exit
          </button>
          <button
            onClick={onLogout}
            className="border border-red-600 text-red-600 px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="mb-8 flex gap-8 border-b border-stone-200">
        <button onClick={() => setTab('gallery')} className={tabClass(tab === 'gallery')}>
          Gallery
        </button>
        <button onClick={() => setTab('portfolio')} className={tabClass(tab === 'portfolio')}>
          Portfolio
        </button>
        <button onClick={() => setTab('messages')} className={tabClass(tab === 'messages')}>
          Messages
        </button>
      </div>

      {tab === 'gallery' && (
        <GalleryManager items={items} setItems={setItems} authFetch={authFetch} />
      )}
      {tab === 'portfolio' && (
        <PortfolioManager
          projects={portfolio.projects}
          setOverrides={portfolio.setOverrides}
          authFetch={authFetch}
        />
      )}
      {tab === 'messages' && <Messages authFetch={authFetch} />}
    </main>
  );
}

// Shows the login form until there is a token, then the admin panel
export default function Admin({ items, setItems, portfolio }) {
  const [token, setToken] = useState(localStorage.getItem("token"));

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
  }

  if (!token) return <Login onLogin={setToken} />;
  return <AdminPanel items={items} setItems={setItems} portfolio={portfolio} onLogout={logout} />;
}
