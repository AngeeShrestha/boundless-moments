import { motion } from 'framer-motion';

export default function Card({ item }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} className="rounded-2xl shadow-lg bg-white">
      <img src={item.image} alt={item.title} className="w-full h-56 object-cover" />
      <div className="p-5">
        <h3 className="font-bold">{item.title}</h3>
        <p className="text-sm text-slate-600">{item.description}</p>
      </div>
    </motion.div>
  );
}
