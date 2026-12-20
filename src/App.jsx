/*
Modernized Boundless Moments — UI Fully Preserved
Unit 13 Website Design & Development
Frontend UI unchanged | Backend integrated
*/

import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  NavLink,
  useNavigate
} from 'react-router-dom';
import { motion } from 'framer-motion';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

/* ================= IMAGE IMPORTS ================= */

import heroMain from './assets/heromain.jpg';
import heroSide from './assets/heroside.jpg';

import city1 from './assets/citypotraits1.jpg';
import city2 from './assets/citypotraits2.jpg';
import city3 from './assets/citypotraits3.jpg';
import city4 from './assets/citypotraits4.jpg';

import event1 from './assets/event1.jpg';
import event2 from './assets/event3.png';

import commercial1 from './assets/commercial1.jpg';

import product1 from './assets/productshoot1.jpg';
import product2 from './assets/productshoot2.png';
import product3 from './assets/productshoot3.jpg';

import urban1 from './assets/urban1.jpg';
import urban2 from './assets/urban2.jpg';
import urban3 from './assets/urban3.jpg';

import wedding1 from './assets/wedding1.jpg';
import wedding2 from './assets/wedding2.jpg';
import wedding3 from './assets/wedding3.jpg';
import wedding4 from './assets/wedding4.jpg';

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Uploaded images are stored as "/uploads/..." so they need the backend address in front
const imgSrc = (url) => (url && url.startsWith("/uploads/") ? `${API}${url}` : url);

/* ================= NAV ================= */

function Nav() {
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

/* ================= HOME ================= */

function Home() {
  return (
    <motion.header
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="min-h-[70vh] bg-gradient-to-r from-slate-900 via-slate-700 to-slate-600 text-white flex items-center"
    >
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-5xl font-bold mb-4">
            Capturing Stories Beyond Boundaries
          </h1>
          <p className="text-slate-200 max-w-md">
            Boundless Moments is a collective of passionate photographers turning fleeting instants
            into timeless art.
          </p>
          <div className="mt-6 flex gap-4">
            <Link to="/portfolio" className="px-5 py-2 bg-white text-slate-800 rounded-lg">
              See Portfolio
            </Link>
            <Link to="/contact" className="px-5 py-2 border rounded-lg">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <img src={heroMain} className="col-span-2 rounded-2xl shadow-lg" />
          <img src={heroSide} className="rounded-2xl shadow-lg" />
        </div>
      </div>
    </motion.header>
  );
}

/* ================= CARD ================= */

function Card({ item }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} className="rounded-2xl shadow-lg bg-white">
      <img src={item.image} className="w-full h-56 object-cover" />
      <div className="p-5">
        <h3 className="font-bold">{item.title}</h3>
        <p className="text-sm text-slate-600">{item.description}</p>
      </div>
    </motion.div>
  );
}

/* ================= PORTFOLIO ================= */

function Portfolio({ items }) {
  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-4xl font-bold mb-10">Featured Projects</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {items.map(it => (
          <Card key={it.id} item={it} />
        ))}
      </div>
    </main>
  );
}

/* ================= GALLERY ================= */

function Gallery({ items }) {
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
            <img src={it.image} className="h-64 w-full object-cover rounded-2xl shadow" />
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

/* ================= ABOUT (RESTORED) ================= */

function About() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12 text-slate-800">
      <h2 className="text-3xl font-bold mb-6">Experience & Skills</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="font-semibold text-lg mb-2">Our Expertise</h3>
          <p>
            Boundless Moments is a creative team of professional photographers with expertise in
            weddings, fashion, and commercial photography.
          </p>
          <ul className="mt-3 list-disc ml-5 space-y-1 text-slate-600">
            <li>Weddings & Events — 200+ shoots</li>
            <li>Commercial & Branding Campaigns</li>
            <li>Editorial & Lifestyle Shoots</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-2">Tools & Achievements</h3>
          <p>
            We work with Adobe Photoshop, Lightroom, Capture One, and professional lighting gear.
          </p>
          <p className="mt-3 italic">
            Recognized by local exhibitions and photography communities.
          </p>
        </div>
      </div>
    </main>
  );
}

/* ================= CONTACT ================= */

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  async function submit(e) {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error("Server error");
      }

      setStatus("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });

    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("Backend not available. Please try later.");
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <form onSubmit={submit} className="grid gap-4">
        <input required placeholder="Name" value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} className="p-3 border rounded" />
        <input required placeholder="Email" value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })} className="p-3 border rounded" />
        <textarea required placeholder="Message" value={form.message}
          onChange={e => setForm({ ...form, message: e.target.value })} className="p-3 border rounded h-32" />
        <button className="bg-slate-900 text-white py-2 rounded">Send</button>
        {status && <p className="text-green-600">{status}</p>}
      </form>
    </main>
  );
}

/* ================= ADMIN ================= */

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(`${API}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }
      localStorage.setItem("token", data.token);
      onLogin(data.token);
    } catch {
      setError("Backend not available. Please try later.");
    }
  }

  return (
    <main className="max-w-md mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold mb-4">Admin Login</h2>
      <form onSubmit={submit} className="grid gap-4">
        <input required placeholder="Username" value={username}
          onChange={e => setUsername(e.target.value)} className="p-3 border rounded" />
        <input required type="password" placeholder="Password" value={password}
          onChange={e => setPassword(e.target.value)} className="p-3 border rounded" />
        <button className="bg-slate-900 text-white py-2 rounded">Login</button>
        {error && <p className="text-red-600">{error}</p>}
      </form>
    </main>
  );
}

function AdminGate({ items, setItems }) {
  const [token, setToken] = useState(localStorage.getItem("token"));

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
  }

  if (!token) return <Login onLogin={setToken} />;
  return <Admin items={items} setItems={setItems} onLogout={logout} />;
}

function Admin({ items, setItems, onLogout }) {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [inputKey, setInputKey] = useState(0); // changing this key clears the file input
  const [tags, setTags] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function add() {
    if (!title || !file) {
      alert("Title and image are required");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", tags);
    formData.append("image", file);

    setBusy(true);
    try {
      const res = await fetch(`${API}/api/gallery`, {
        method: "POST",
        // no Content-Type here: the browser sets it automatically for file uploads
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: formData
      });

      if (res.status === 401 || res.status === 403) { onLogout(); return; }
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.message || "Could not add item");
        return;
      }

      const data = await res.json();
      setItems(prev => [{
        id: data._id,
        title: data.title,
        image: imgSrc(data.imageUrl),
        description: 'New project',
        tags: data.category ? data.category.split(',').map(t => t.trim()) : []
      }, ...prev]);

      setTitle('');
      setTags('');
      setFile(null);
      setInputKey(k => k + 1);
    } catch {
      alert("Backend not available. Please try later.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this item?")) return;

    const res = await fetch(`${API}/api/gallery/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });

    if (res.status === 401 || res.status === 403) { onLogout(); return; }
    if (res.ok) {
      setItems(prev => prev.filter(it => it.id !== id));
    } else {
      alert("Could not delete item");
    }
  }

  // only items added through the admin panel (string ids) can be deleted
  const deletable = items.filter(it => typeof it.id === 'string');

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-4">Admin Panel</h2>
      <div className="grid gap-3">
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} className="p-3 border rounded" />
        <input
          key={inputKey}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={e => setFile(e.target.files[0] || null)}
          className="p-3 border rounded"
        />
        <input placeholder="Tags (comma separated)" value={tags} onChange={e => setTags(e.target.value)} className="p-3 border rounded" />
        <button onClick={add} disabled={busy} className="bg-green-600 text-white py-2 rounded disabled:opacity-60">
          {busy ? "Uploading..." : "Add Item"}
        </button>
        <button onClick={() => navigate('/')} className="border py-2 rounded">Exit</button>
        <button onClick={onLogout} className="border border-red-600 text-red-600 py-2 rounded">Logout</button>
      </div>

      <h3 className="text-xl font-bold mt-10 mb-3">Added Items</h3>
      {deletable.length === 0 && <p className="text-slate-500">Nothing added yet.</p>}
      <div className="grid gap-3">
        {deletable.map(it => (
          <div key={it.id} className="flex items-center gap-4 border rounded p-3">
            <img src={it.image} className="w-16 h-16 object-cover rounded" />
            <span className="flex-1 font-medium">{it.title}</span>
            <button onClick={() => remove(it.id)} className="bg-red-600 text-white px-3 py-1 rounded">
              Delete
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

/* ================= MAIN APP ================= */

export default function App() {
  const [items, setItems] = useState(sampleItems());

  useEffect(() => {
    fetch(`${API}/api/gallery`)
      .then(res => res.json())
      .then(data => {
        const mapped = data.map(item => ({
          id: item._id,
          title: item.title,
          image: imgSrc(item.imageUrl),
          description: 'Gallery item',
          tags: item.category ? item.category.split(',').map(t => t.trim()) : []
        }));
        if (mapped.length > 0) {
          setItems([...mapped, ...sampleItems()]);
        }
      })
      .catch(() => console.warn("Backend unavailable, using sample data"));
  }, []);

  return (
    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio items={items} />} />
        <Route path="/gallery" element={<Gallery items={items} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<AdminGate items={items} setItems={setItems} />} />
      </Routes>
    </Router>
  );
}

/* ================= SAMPLE DATA ================= */

function sampleItems() {
  return [
    { id: 1, title: 'City Portrait 1', image: city1, description: 'Urban lifestyle portrait.', tags: ['Portrait', 'Urban'] },
    { id: 2, title: 'City Portrait 2', image: city2, description: 'Creative street composition.', tags: ['Portrait', 'City'] },
    { id: 3, title: 'City Portrait 3', image: city3, description: 'Natural light portrait.', tags: ['Portrait'] },
    { id: 4, title: 'City Portrait 4', image: city4, description: 'Dramatic city atmosphere.', tags: ['Urban', 'Street'] },
    { id: 5, title: 'Event Highlight', image: event1, description: 'Event coverage.', tags: ['Event'] },
    { id: 6, title: 'Event Moments', image: event2, description: 'Candid event moments.', tags: ['Event'] },
    { id: 7, title: 'Commercial Campaign', image: commercial1, description: 'Professional shoot.', tags: ['Commercial'] },
    { id: 8, title: 'Product Shoot 1', image: product1, description: 'High-end product.', tags: ['Product'] },
    { id: 9, title: 'Product Shoot 2', image: product2, description: 'Studio product lighting.', tags: ['Product'] },
    { id: 10, title: 'Product Shoot 3', image: product3, description: 'Clean product composition.', tags: ['Product'] },
    { id: 11, title: 'Urban Scene 1', image: urban1, description: 'Street photography.', tags: ['Urban', 'Street'] },
    { id: 12, title: 'Urban Scene 2', image: urban2, description: 'City life.', tags: ['Urban'] },
    { id: 13, title: 'Urban Scene 3', image: urban3, description: 'Urban architecture.', tags: ['Urban', 'City'] },
    { id: 14, title: 'Wedding Moment', image: wedding1, description: 'Wedding capture.', tags: ['Wedding'] },
    { id: 15, title: 'Wedding Details', image: wedding2, description: 'Wedding details.', tags: ['Wedding'] },
    { id: 16, title: 'Wedding Portrait', image: wedding3, description: 'Couple portrait.', tags: ['Wedding', 'Portrait'] },
    { id: 17, title: 'Wedding Celebration', image: wedding4, description: 'Celebration shots.', tags: ['Wedding', 'Event'] }
  ];
}