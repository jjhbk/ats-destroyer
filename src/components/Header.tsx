'use client';

import { motion } from 'framer-motion';

export function Header() {
  return (
    <header className="text-center py-12 px-4 relative z-10">
      {/* Main Title with Gradient Animation */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-bold mb-6 relative"
        style={{ fontFamily: 'var(--font-press-start)' }}
      >
        <span
          className="bg-gradient-to-r from-[var(--poke-yellow)] via-[var(--poke-red)] to-[var(--poke-blue)] bg-clip-text text-transparent animate-gradient"
          style={{
            backgroundSize: '200% 200%',
            animation: 'holographic-shimmer 3s ease infinite',
          }}
        >
          ATS DESTROYER 9000
        </span>
      </motion.h1>

      {/* Glitch Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="inline-block mb-6"
      >
        <div
          className="px-6 py-2 bg-[var(--poke-red)] border-2 border-[var(--poke-yellow)] transform -rotate-2 shadow-lg"
          style={{ fontFamily: 'var(--font-space-mono)' }}
        >
          <span className="text-white font-bold text-sm md:text-base tracking-wider glitch-text">
            ⚠ SATIRICAL TOOL ⚠
          </span>
        </div>
      </motion.div>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-xl md:text-2xl font-semibold"
        style={{ fontFamily: 'var(--font-exo-2)' }}
      >
        <span className="neon-glow-cyan text-[var(--neon-cyan)] bg-black/40 px-4 py-2 rounded-lg backdrop-blur-sm border border-[var(--neon-cyan)]/30 inline-block">
          Gotta Catch All Keywords™
        </span>
      </motion.p>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-sm md:text-base text-gray-400 mt-4 max-w-2xl mx-auto"
        style={{ fontFamily: 'var(--font-exo-2)' }}
      >
        Generate hilariously fake Pokémon-style resumes that expose how broken ATS systems really are.
        <br />
        <span className="text-[var(--neon-pink)] font-bold">
          Because if the system is a game, let&apos;s play it.
        </span>
      </motion.p>
    </header>
  );
}
