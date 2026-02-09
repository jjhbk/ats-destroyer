'use client';

import { motion } from 'framer-motion';
import { GeneratorConfig } from '@/lib/types';
import { companyOptions as companies, roleOptions as roles, absurdityLevels } from '@/lib/data';

interface ConfigPanelProps {
  config: GeneratorConfig;
  onConfigChange: (updates: Partial<GeneratorConfig>) => void;
}

export function ConfigPanel({ config, onConfigChange }: ConfigPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl shadow-2xl p-6 mb-8 border-2 border-[var(--neon-cyan)] border-opacity-30 max-w-3xl mx-auto"
    >
      <h2
        className="text-2xl md:text-3xl font-bold mb-6 text-[var(--neon-cyan)]"
        style={{ fontFamily: 'var(--font-press-start)' }}
      >
        Configure Resume
      </h2>

      <div className="space-y-6">
        {/* Target Company */}
        <div>
          <label
            className="block text-sm font-bold mb-2 text-[var(--poke-yellow)] uppercase tracking-wider"
            style={{ fontFamily: 'var(--font-space-mono)' }}
          >
            🎯 Target Company
          </label>
          <select
            value={config.company}
            onChange={(e) => onConfigChange({ company: e.target.value })}
            className="w-full p-3 bg-gray-800 border-2 border-gray-700 rounded-lg text-white focus:border-[var(--neon-cyan)] focus:outline-none transition-colors"
            style={{ fontFamily: 'var(--font-exo-2)' }}
          >
            <option value="">Select a company...</option>
            {companies.map((company) => (
              <option key={company.value} value={company.value}>
                {company.label} ({company.industry})
              </option>
            ))}
          </select>
        </div>

        {/* Target Role */}
        <div>
          <label
            className="block text-sm font-bold mb-2 text-[var(--poke-yellow)] uppercase tracking-wider"
            style={{ fontFamily: 'var(--font-space-mono)' }}
          >
            💼 Target Role
          </label>
          <select
            value={config.role}
            onChange={(e) => onConfigChange({ role: e.target.value })}
            className="w-full p-3 bg-gray-800 border-2 border-gray-700 rounded-lg text-white focus:border-[var(--neon-cyan)] focus:outline-none transition-colors"
            style={{ fontFamily: 'var(--font-exo-2)' }}
          >
            <option value="">Select a role...</option>
            {roles.map((role) => (
              <option key={role.value} value={role.value}>
                {role.label}
              </option>
            ))}
          </select>
        </div>

        {/* Absurdity Level */}
        <div>
          <label
            className="block text-sm font-bold mb-3 text-[var(--poke-yellow)] uppercase tracking-wider"
            style={{ fontFamily: 'var(--font-space-mono)' }}
          >
            🎲 Absurdity Level
          </label>
          <div className="space-y-3">
            {absurdityLevels.map((level) => (
              <motion.label
                key={level.value}
                whileHover={{ scale: 1.02 }}
                className="flex items-start p-3 bg-gray-800 rounded-lg border-2 border-gray-700 hover:border-[var(--neon-green)] cursor-pointer transition-all"
              >
                <input
                  type="radio"
                  name="absurdity"
                  value={level.value}
                  checked={config.absurdity === level.value}
                  onChange={(e) => onConfigChange({ absurdity: Number(e.target.value) })}
                  className="mr-3 mt-1 accent-[var(--neon-green)]"
                />
                <div className="flex-1">
                  <span
                    className="font-bold text-white block mb-1"
                    style={{ fontFamily: 'var(--font-exo-2)' }}
                  >
                    {level.label}
                  </span>
                  <span
                    className="text-sm text-gray-400"
                    style={{ fontFamily: 'var(--font-exo-2)' }}
                  >
                    {level.description}
                  </span>
                </div>
              </motion.label>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
