'use client';

import { motion } from 'framer-motion';
import { roastMessages } from '@/lib/data';

export function RoastBox() {
  const randomRoast = roastMessages[Math.floor(Math.random() * roastMessages.length)];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="bg-[var(--poke-red)] bg-opacity-20 border-2 border-[var(--poke-red)] rounded-xl p-6 mb-8 shadow-lg"
    >
      <h3
        className="text-xl font-bold mb-3 text-[var(--poke-red)] uppercase tracking-wider flex items-center gap-2"
        style={{ fontFamily: 'var(--font-space-mono)' }}
      >
        🔥 Reality Check
      </h3>
      <p
        className="text-lg italic text-white leading-relaxed"
        style={{ fontFamily: 'var(--font-exo-2)' }}
      >
        &quot;{randomRoast}&quot;
      </p>
    </motion.div>
  );
}
