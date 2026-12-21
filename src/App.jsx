/*
Boundless Moments
Unit 13 Website Design & Development
React frontend | Express backend
*/

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import { API, imgSrc } from './config';
import sampleItems from './data/sampleItems';
import usePortfolio from './data/usePortfolio';

import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

// Nav + animated page content + Footer. Lives inside <Router> so it can read the URL.
function Layout({ items, setItems, portfolio }) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const reduceMotion = useReducedMotion(); // respect "reduce motion" system setting

  return (
    <div className="flex min-h-screen flex-col">
      <Nav />

      <div className="flex-1">
        {/* "wait" = the old page fades out first, then the new page fades in */}
        <AnimatePresence
          mode="wait"
          initial={false}
          onExitComplete={() =>
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
          }
        >
          <motion.div
            key={location.pathname}
            // the nav is fixed, so every page except the full-screen home hero needs top space
            className={isHome ? '' : 'pt-16'}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home items={items} />} />
              <Route path="/portfolio" element={<Portfolio projects={portfolio.projects} />} />
              <Route path="/gallery" element={<Gallery items={items} />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<Admin items={items} setItems={setItems} portfolio={portfolio} />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </div>

      <Footer />
    </div>
  );
}

export default function App() {
  const [items, setItems] = useState(sampleItems());
  const portfolio = usePortfolio();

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
      <Layout items={items} setItems={setItems} portfolio={portfolio} />
    </Router>
  );
}
