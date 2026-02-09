// Core type definitions for ATS Destroyer 9000

export interface PokemonData {
  name: string;
  type: string;
  color: string;
  stats: {
    synergy: number;
    leadership: number;
    innovation: number;
    rockstar: number;
  };
}

export interface CompanyOption {
  value: string;
  label: string;
  industry: string;
}

export interface RoleOption {
  value: string;
  label: string;
  level: 'entry' | 'mid' | 'senior' | 'executive';
}

export interface AbsurdityLevel {
  value: number;
  label: string;
  description: string;
}

export interface BuzzwordSet {
  adjectives: string[];
  verbs: string[];
  nouns: string[];
  metrics: string[];
}

export interface Move {
  name: string;
  type: string;
  damage: string;
}

export interface GeneratedResume {
  // Compatibility with UI components (designer expects these)
  pokemon: PokemonData;
  company: string;
  role: string;
  skills: string[]; // Just move names for display
  achievements: string[]; // Same as experience
  atsScore: number;
  timestamp: Date;

  // New fields from backend (Task #3 requirements)
  name: string;
  hp: number;
  type: string;
  typeBadgeColor: string;
  title: string;
  moves: Move[];
  keywords: string[];
  experience: string[];
  roast: string;
}

export interface GeneratorConfig {
  company: string;
  role: string;
  absurdity: number;
}

export interface StatsData {
  applicationsDestroyed: number;
  atsSystemsPwned: number;
  recruitersMindBlown: number;
  buzzwordsGenerated: number;
}
