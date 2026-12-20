/*
Boundless Moments
Unit 13 Website Design & Development
React frontend | Express backend
*/

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import { API, imgSrc } from './config';
import sampleItems from './data/sampleItems';

import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

// Nav + page content + Footer. Lives inside <Router> so it can read the current URL.
function Layout({ items, setItems }) {
  const { pathname, hash } = useLocation();
  const isHome = pathname === '/';

  // start each new page at the top (but let #anchor links do their own scrolling)
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      {/* the nav is fixed, so every page except the full-screen home hero needs top space */}
      <div className={`flex-1 ${isHome ? '' : 'pt-16'}`}>
        <Routes>
          <Route path="/" element={<Home items={items} />} />
          <Route path="/portfolio" element={<Portfolio items={items} />} />
          <Route path="/gallery" element={<Gallery items={items} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin items={items} setItems={setItems} />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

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
      <Layout items={items} setItems={setItems} />
    </Router>
  );
}
