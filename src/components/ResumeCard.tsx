'use client';

import { motion } from 'framer-motion';
import { GeneratedResume } from '@/lib/types';
import { downloadResume } from '@/lib/downloadResume';

interface ResumeCardProps {
  resume: GeneratedResume;
}

export function ResumeCard({ resume }: ResumeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, type: 'spring', bounce: 0.3 }}
      className="max-w-4xl mx-auto mb-12"
    >
      {/* Holographic Pokémon Card */}
      <div className="pokemon-card bg-[var(--bg-card)] rounded-2xl shadow-2xl p-1 relative overflow-hidden">
        {/* Holographic overlay effect */}
        <div className="holographic-overlay" />

        {/* Card inner content */}
        <div className="relative z-10 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-6 md:p-8">
          {/* Header: Name + HP */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-4xl font-bold text-white mb-2"
                style={{ fontFamily: 'var(--font-press-start)' }}
              >
                {resume.pokemon.name}
              </motion.h2>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-sm text-gray-400"
                style={{ fontFamily: 'var(--font-space-mono)' }}
              >
                {resume.role} • {resume.company}
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, type: 'spring' }}
              className="flex items-center gap-2"
              style={{ fontFamily: 'var(--font-space-mono)' }}
            >
              <span className="text-[var(--poke-red)] font-bold text-xl">HP</span>
              <span className="text-white font-bold text-2xl">{resume.atsScore}</span>
            </motion.div>
          </div>

          {/* Type Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-6"
          >
            <span
              className="inline-block px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wide"
              style={{
                backgroundColor: resume.pokemon.color,
                fontFamily: 'var(--font-space-mono)',
                boxShadow: `0 0 20px ${resume.pokemon.color}80`,
              }}
            >
              {resume.pokemon.type}
            </span>
          </motion.div>

          {/* Moves Section (Skills as Pokémon Moves) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-6 bg-gray-800 rounded-xl p-4 border border-gray-700"
          >
            <h3
              className="text-[var(--poke-yellow)] font-bold mb-3 text-sm uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-space-mono)' }}
            >
              ⚔ Moves
            </h3>
            <div className="space-y-2">
              {resume.skills.slice(0, 4).map((skill, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + idx * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-2 h-2 bg-[var(--neon-cyan)] rounded-full" />
                  <span className="text-white font-medium" style={{ fontFamily: 'var(--font-exo-2)' }}>
                    {skill}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Keyword Cloud */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mb-6"
          >
            <h3
              className="text-[var(--neon-green)] font-bold mb-3 text-sm uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-space-mono)' }}
            >
              🎯 Keyword Stuffing
            </h3>
            <div className="flex flex-wrap gap-2">
              {resume.keywords.map((keyword, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + idx * 0.05, type: 'spring' }}
                  className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--neon-green)] bg-opacity-20 text-[var(--neon-green)] border border-[var(--neon-green)]"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                >
                  {keyword}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Experience/Achievements Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mb-6"
          >
            <h3
              className="text-[var(--neon-pink)] font-bold mb-3 text-sm uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-space-mono)' }}
            >
              💼 Experience & Achievements
            </h3>
            <div className="space-y-3 bg-gray-800 rounded-xl p-4 border border-gray-700 max-h-96 overflow-y-auto">
              {resume.experience.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.95 + idx * 0.05 }}
                  className="flex items-start gap-2"
                >
                  <div className="w-1.5 h-1.5 bg-[var(--neon-pink)] rounded-full mt-2 flex-shrink-0" />
                  <span
                    className="text-gray-200 text-sm leading-relaxed"
                    style={{ fontFamily: 'var(--font-exo-2)' }}
                  >
                    {exp}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ATS Score Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="mb-6"
          >
            <div className="flex justify-between items-center mb-2">
              <span
                className="text-[var(--neon-cyan)] font-bold text-sm uppercase tracking-wider"
                style={{ fontFamily: 'var(--font-space-mono)' }}
              >
                📊 ATS Score
              </span>
              <span className="text-white font-bold text-lg">{resume.atsScore}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${resume.atsScore}%` }}
                transition={{ duration: 1.5, delay: 1.1, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{
                  background: `linear-gradient(90deg, var(--poke-red) 0%, var(--poke-yellow) 50%, var(--neon-green) 100%)`,
                  boxShadow: '0 0 10px rgba(57, 255, 20, 0.5)',
                }}
              />
            </div>
          </motion.div>

          {/* Roast Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="bg-[var(--poke-red)] bg-opacity-20 border-2 border-[var(--poke-red)] rounded-xl p-4"
          >
            <h3
              className="text-[var(--poke-red)] font-bold mb-2 text-sm uppercase tracking-wider flex items-center gap-2"
              style={{ fontFamily: 'var(--font-space-mono)' }}
            >
              🔥 Roast
            </h3>
            <p
              className="text-white text-sm leading-relaxed italic"
              style={{ fontFamily: 'var(--font-exo-2)' }}
            >
              &quot;{resume.roast}&quot;
            </p>
          </motion.div>

          {/* Download Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="mb-6"
          >
            <h3
              className="text-[var(--poke-yellow)] font-bold mb-3 text-sm uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-space-mono)' }}
            >
              💾 Download Resume
            </h3>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => downloadResume(resume, 'txt')}
                className="px-4 py-2 bg-[var(--poke-blue)] hover:bg-opacity-80 text-white font-bold rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
                style={{ fontFamily: 'var(--font-space-mono)' }}
              >
                📄 TXT
              </button>
              <button
                onClick={() => downloadResume(resume, 'md')}
                className="px-4 py-2 bg-[var(--neon-cyan)] hover:bg-opacity-80 text-black font-bold rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
                style={{ fontFamily: 'var(--font-space-mono)' }}
              >
                📝 Markdown
              </button>
              <button
                onClick={() => downloadResume(resume, 'json')}
                className="px-4 py-2 bg-[var(--neon-purple)] hover:bg-opacity-80 text-white font-bold rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
                style={{ fontFamily: 'var(--font-space-mono)' }}
              >
                🔧 JSON
              </button>
            </div>
          </motion.div>

          {/* Card Footer - Pokémon Stats Style */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="mt-6 pt-6 border-t border-gray-700 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {Object.entries(resume.pokemon.stats).map(([stat, value]) => (
              <div key={stat} className="text-center">
                <div
                  className="text-xs text-gray-400 uppercase mb-1"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                >
                  {stat}
                </div>
                <div
                  className="text-2xl font-bold text-[var(--poke-yellow)]"
                  style={{ fontFamily: 'var(--font-press-start)' }}
                >
                  {value}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
