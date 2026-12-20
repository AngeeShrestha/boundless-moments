import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import heroMain from '../assets/heromain.jpg';
import heroSide from '../assets/heroside.jpg';

export default function Home() {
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
          <img src={heroMain} alt="Featured photograph" className="col-span-2 rounded-2xl shadow-lg" />
          <img src={heroSide} alt="Featured photograph" className="rounded-2xl shadow-lg" />
        </div>
      </div>
    </motion.header>
  );
}
