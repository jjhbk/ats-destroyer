'use client';

import { motion } from 'framer-motion';

export function Footer() {
  return (
    <footer className="relative z-10 text-center py-12 px-4 border-t border-gray-800">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto"
      >
        <p className="mb-4 text-base" style={{ fontFamily: 'var(--font-exo-2)' }}>
          <strong className="text-[var(--poke-red)] font-bold">⚠ Disclaimer:</strong>{' '}
          <span className="text-gray-300">
            This is satire. Please don&apos;t actually submit AI-generated nonsense to real companies.
          </span>
        </p>
        <p className="text-gray-400 mb-4" style={{ fontFamily: 'var(--font-exo-2)' }}>
          ATS Destroyer 9000 is a parody project highlighting the absurdity of keyword-stuffed resumes and broken hiring systems.
        </p>
        <p className="text-sm text-gray-500 mt-6" style={{ fontFamily: 'var(--font-space-mono)' }}>
          Built with Next.js, TypeScript, and a healthy dose of sarcasm.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <span className="text-[var(--poke-yellow)] text-2xl">⚡</span>
          <span className="text-[var(--poke-red)] text-2xl">🔥</span>
          <span className="text-[var(--poke-blue)] text-2xl">💧</span>
        </div>
      </motion.div>
    </footer>
  );
}
