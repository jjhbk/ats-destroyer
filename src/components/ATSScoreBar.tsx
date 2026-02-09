'use client';

import { motion } from 'framer-motion';

interface ATSScoreBarProps {
  score: number;
}

export function ATSScoreBar({ score }: ATSScoreBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl shadow-2xl p-6 mb-8 border-2 border-[var(--neon-green)] border-opacity-30"
    >
      <h3
        className="text-xl font-bold mb-4 text-[var(--neon-green)] uppercase tracking-wider"
        style={{ fontFamily: 'var(--font-space-mono)' }}
      >
        📊 ATS Compatibility Score
      </h3>
      <div className="relative w-full h-10 bg-gray-700 rounded-full overflow-hidden border-2 border-gray-600">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
          className="absolute top-0 left-0 h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, var(--poke-red) 0%, var(--poke-yellow) 50%, var(--neon-green) 100%)`,
            boxShadow: '0 0 15px rgba(57, 255, 20, 0.6)',
          }}
        />
        <div
          className="absolute inset-0 flex items-center justify-center font-bold text-xl text-white z-10"
          style={{ fontFamily: 'var(--font-press-start)', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}
        >
          {score}%
        </div>
      </div>
      <p
        className="text-center text-sm text-gray-400 mt-3 italic"
        style={{ fontFamily: 'var(--font-exo-2)' }}
      >
        Perfect for robots, questionable for humans 🤖
      </p>
    </motion.div>
  );
}
