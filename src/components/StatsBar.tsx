'use client';

import { motion } from 'framer-motion';
import { StatsData } from '@/lib/types';

interface StatsBarProps {
  stats: StatsData;
}

export function StatsBar({ stats }: StatsBarProps) {
  const statsArray = [
    { value: stats.applicationsDestroyed, label: 'Applications Destroyed', icon: '💥', color: 'var(--poke-red)' },
    { value: stats.atsSystemsPwned, label: 'ATS Systems Pwned', icon: '🎯', color: 'var(--poke-blue)' },
    { value: stats.recruitersMindBlown, label: 'Recruiters Mind-Blown', icon: '🤯', color: 'var(--neon-pink)' },
    { value: stats.buzzwordsGenerated, label: 'Buzzwords Generated', icon: '⚡', color: 'var(--poke-yellow)' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {statsArray.map((stat, idx) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
          className="text-center bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-4 border-2 hover:border-opacity-80 transition-all"
          style={{ borderColor: stat.color }}
        >
          <div className="text-3xl mb-2">{stat.icon}</div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: idx * 0.1 + 0.2, type: 'spring' }}
            className="text-2xl md:text-3xl font-bold mb-1"
            style={{ fontFamily: 'var(--font-press-start)', color: stat.color }}
          >
            {stat.value.toLocaleString()}
          </motion.div>
          <div
            className="text-xs text-gray-400 uppercase tracking-wider"
            style={{ fontFamily: 'var(--font-space-mono)' }}
          >
            {stat.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
