import { memo } from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';

export const Section = ({ title, children }) => (
  <section className="mx-auto max-w-6xl px-4 py-10"><h2 className="mb-6 text-3xl font-bold">{title}</h2>{children}</section>
);
export const Card = memo(function Card({ title, text }) {
  return (
    <motion.article whileHover={{ y: -5 }} className="card">
      <FiCheckCircle aria-hidden className="mb-2 text-2xl text-fuchsia-700 dark:text-fuchsia-300" />
      <h3 className="font-semibold">{title}</h3>{text && <p className="text-sm opacity-75">{text}</p>}
    </motion.article>
  );
});
