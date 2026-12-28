import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, Section } from '../components/ui.jsx';
import { reasons } from '../data/site.js';

export default function Home() {
  return (
    <>
      <div className="bg-gradient-to-br from-slate-950 via-fuchsia-950 to-rose-900 px-4 py-24 text-center text-white">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-extrabold md:text-6xl">Study Smart. Dream Big. Achieve Success.</motion.h1>
        <p className="mx-auto mt-4 max-w-2xl">A peaceful and modern study space designed for students preparing for competitive exams, school, college, and professional careers.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Link to="/admission" className="btn">Join Now</Link><Link to="/contact" className="btn">Contact Us</Link><Link to="/facilities" className="btn">View Facilities</Link></div>
      </div>
      <Section title="Why choose us"><div className="grid-cards">{reasons.map((r) => <Card key={r} title={r} />)}</div></Section>
    </>
  );
}
