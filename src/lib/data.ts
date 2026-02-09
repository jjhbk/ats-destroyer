// Data sets for ATS Destroyer 9000
import { CompanyOption, RoleOption, AbsurdityLevel, BuzzwordSet, PokemonData } from './types';

// Company data with specific buzzwords and culture phrases
export const companies: Record<string, {
  name: string;
  buzzwords: string[];
  culture: string[];
  interviewMemes: string[];
}> = {
  google: {
    name: 'Google',
    buzzwords: [
      'moonshot thinking', '10x engineer', 'Googleyness', 'data-driven', 'ML-first',
      'scalable infrastructure', 'distributed systems', 'A/B testing', 'user-centric',
      'search optimization', 'TPU acceleration', 'global scale', 'microservices',
      'kubernetes orchestration', 'Site Reliability Engineering', 'blameless postmortems',
      'design docs', 'code reviews', 'tech lead', 'L7 impact'
    ],
    culture: ['Don\'t be evil (jk we removed that)', 'Bring your whole self to work', 'Think big, start small', 'Fail fast, learn faster'],
    interviewMemes: ['whiteboard algorithm grind', 'system design marathon', 'Googleyness check', 'hiring committee roulette']
  },
  meta: {
    name: 'Meta',
    buzzwords: [
      'move fast and break things', 'metaverse-ready', 'social graph optimization',
      'engagement metrics', 'React ecosystem', 'GraphQL APIs', 'real-time data pipelines',
      'feed ranking algorithms', 'content moderation AI', 'privacy-focused', 'cross-platform',
      'hack-a-thons', 'growth loops', 'viral coefficients', 'MAU/DAU optimization',
      'React Native', 'PyTorch', 'Messenger integration', 'Instagram synergies', 'WhatsApp scale'
    ],
    culture: ['Ship it and iterate', 'Code wins arguments', 'Be bold', 'Focus on impact'],
    interviewMemes: ['behavioral loop', 'Jedi code challenges', 'meta questions about Meta', 'Zuck\'s vision alignment check']
  },
  amazon: {
    name: 'Amazon',
    buzzwords: [
      'customer obsession', 'bias for action', 'ownership mentality', 'frugality at scale',
      'AWS cloud architecture', 'dive deep', 'deliver results', 'think big', 'invent and simplify',
      'S3 bucket optimization', 'Lambda functions', 'DynamoDB mastery', 'EC2 autoscaling',
      'two-pizza teams', 'working backwards', 'PR/FAQ documents', 'leadership principles',
      'operational excellence', 'high standards', 'disagree and commit'
    ],
    culture: ['Day 1 mentality', 'It\'s always Day 1', 'Customer is always right (even when wrong)', 'Deliver impossible deadlines'],
    interviewMemes: ['16 leadership principles interrogation', 'STAR method speedrun', 'bar raiser gauntlet', 'on-call horror stories']
  },
  apple: {
    name: 'Apple',
    buzzwords: [
      'insanely great', 'attention to detail', 'design-first thinking', 'ecosystem integration',
      'Swift development', 'SwiftUI mastery', 'Core ML', 'ARKit experiences', 'privacy by design',
      'seamless user experience', 'hardware-software integration', 'aesthetic perfection',
      'accessibility features', 'app store optimization', 'Human Interface Guidelines',
      'push notification strategies', 'iCloud sync', 'universal apps', 'Combine framework'
    ],
    culture: ['Think different', 'Secrecy is sacred', 'Design is how it works', 'Ship when it\'s ready (but also ship now)'],
    interviewMemes: ['NDA everything', 'design critique gauntlet', 'Steve Jobs cosplay', 'polishing pixels for 6 months']
  },
  microsoft: {
    name: 'Microsoft',
    buzzwords: [
      'cloud-first', 'Azure expertise', 'enterprise solutions', 'developer productivity',
      'TypeScript mastery', 'GitHub integration', '.NET ecosystem', 'VS Code extensions',
      'Teams collaboration', 'Power Platform', 'Dynamics 365', 'cross-platform development',
      'accessibility champion', 'open source contributions', 'hybrid cloud', 'AI copilots',
      'backwards compatibility', 'enterprise security', 'Active Directory', 'Azure DevOps'
    ],
    culture: ['Growth mindset', 'One Microsoft', 'Diversity and inclusion', 'Learn it all, not know it all'],
    interviewMemes: ['Satya\'s book club', 'Teams vs Slack debates', 'Windows legacy maintenance', 'LinkedIn synergy pitch']
  },
  netflix: {
    name: 'Netflix',
    buzzwords: [
      'freedom and responsibility', 'context not control', 'highly aligned loosely coupled',
      'streaming optimization', 'recommendation algorithms', 'A/B test everything',
      'microservices at scale', 'chaos engineering', 'observability', 'content delivery networks',
      'encoding pipelines', 'personalization engines', 'multi-region failover', 'NoSQL databases',
      'GraphQL federations', 'real-time analytics', 'predictive modeling', 'subscriber growth'
    ],
    culture: ['No rules rules', 'Adequate performance gets generous severance', 'Keeper test', 'Radical candor'],
    interviewMemes: ['culture deck interrogation', 'unlimited PTO but never take it', 'keeper test anxiety', 'binge-watching during standup']
  },
  tesla: {
    name: 'Tesla',
    buzzwords: [
      'accelerating sustainable energy', 'first principles thinking', 'rapid iteration',
      'autopilot algorithms', 'neural networks', 'computer vision', 'embedded systems',
      'battery optimization', 'manufacturing automation', 'over-the-air updates', 'real-time control',
      'sensor fusion', 'fleet learning', 'edge computing', 'robotics', 'gigafactory scale',
      'vertical integration', 'production hell survivor', 'Elon time', 'full self-driving'
    ],
    culture: ['Move at Elon speed', 'Sleep in the factory', 'Production hell is normal', 'Mars or bust'],
    interviewMemes: ['Elon tweets as requirements', '100 hour work weeks', 'Twitter memes as specs', 'fired by tweet']
  },
  openai: {
    name: 'OpenAI',
    buzzwords: [
      'AGI safety', 'alignment research', 'transformer architectures', 'large language models',
      'RLHF pipelines', 'prompt engineering', 'fine-tuning at scale', 'responsible AI',
      'constitutional AI', 'emergent behaviors', 'few-shot learning', 'GPT optimization',
      'API monetization', 'hallucination mitigation', 'model interpretability', 'scaling laws',
      'compute efficiency', 'democratizing AI', 'chatbot UX', 'AI safety research'
    ],
    culture: ['AGI by 2025 (definitely)', 'Research excellence', 'Thoughtful deployment', 'The race to AGI'],
    interviewMemes: ['Sam Altman appearance', 'paperclip maximizer scenarios', 'existential risk debates', 'GPT-5 speculation']
  }
};

export const companyOptions: CompanyOption[] = [
  { value: 'google', label: 'Google', industry: 'Search/Cloud' },
  { value: 'meta', label: 'Meta', industry: 'Social Media' },
  { value: 'amazon', label: 'Amazon', industry: 'E-commerce/Cloud' },
  { value: 'apple', label: 'Apple', industry: 'Consumer Tech' },
  { value: 'microsoft', label: 'Microsoft', industry: 'Enterprise Software' },
  { value: 'netflix', label: 'Netflix', industry: 'Streaming' },
  { value: 'tesla', label: 'Tesla', industry: 'Automotive/Energy' },
  { value: 'openai', label: 'OpenAI', industry: 'AI Research' },
];

// Role data with specific skills and achievement templates
export const roles: Record<string, {
  title: string;
  skills: string[];
  achievements: string[];
  metrics: string[];
}> = {
  swe: {
    title: 'Senior Software Engineer',
    skills: [
      'Kubernetes', 'Docker', 'Microservices', 'REST APIs', 'GraphQL', 'TypeScript',
      'React', 'Node.js', 'Python', 'Go', 'System Design', 'AWS', 'CI/CD',
      'Test-Driven Development', 'Agile Methodologies', 'Git', 'PostgreSQL', 'Redis'
    ],
    achievements: [
      'Refactored monolith into {num} microservices',
      'Reduced API latency by {percent}%',
      'Built {feature} from scratch serving {users} users',
      'Optimized database queries achieving {improvement}x speedup',
      'Shipped {num} production features with zero downtime'
    ],
    metrics: ['99.99% uptime', '10ms p95 latency', '1M+ requests/day', '50% cost reduction', '10x throughput increase']
  },
  pm: {
    title: 'Senior Product Manager',
    skills: [
      'Product Strategy', 'Roadmap Planning', 'Stakeholder Management', 'Data Analytics',
      'User Research', 'A/B Testing', 'SQL', 'Jira', 'Figma', 'Go-to-Market Strategy',
      'OKRs', 'Agile/Scrum', 'User Stories', 'Prioritization Frameworks', 'Market Analysis'
    ],
    achievements: [
      'Launched {product} generating ${revenue}M ARR',
      'Increased user engagement by {percent}%',
      'Led cross-functional team of {num} engineers',
      'Defined vision for {feature} adopted by {users} users',
      'Reduced churn by {percent}% through {initiative}'
    ],
    metrics: ['$10M ARR impact', '300% user growth', '95 NPS score', '40% conversion lift', '2M MAU']
  },
  ds: {
    title: 'Senior Data Scientist',
    skills: [
      'Machine Learning', 'Python', 'R', 'TensorFlow', 'PyTorch', 'SQL', 'Spark',
      'Statistical Modeling', 'A/B Testing', 'Feature Engineering', 'Deep Learning',
      'NLP', 'Computer Vision', 'Time Series Analysis', 'Causal Inference', 'MLOps'
    ],
    achievements: [
      'Built ML model improving {metric} by {percent}%',
      'Deployed recommendation system increasing revenue by ${amount}M',
      'Reduced false positives in {system} by {percent}%',
      'Created forecasting model with {accuracy}% accuracy',
      'Automated {process} saving {hours} hours/week'
    ],
    metrics: ['95% model accuracy', '$5M revenue lift', '80% precision/recall', '1000+ experiments', '10PB data processed']
  },
  designer: {
    title: 'Senior Product Designer',
    skills: [
      'Figma', 'Design Systems', 'User Research', 'Prototyping', 'Interaction Design',
      'Visual Design', 'Accessibility', 'Usability Testing', 'Wireframing', 'Information Architecture',
      'Design Thinking', 'Sketch', 'Adobe Creative Suite', 'Responsive Design', 'Animation'
    ],
    achievements: [
      'Redesigned {feature} increasing conversion by {percent}%',
      'Established design system used by {num} products',
      'Led research study with {num} users uncovering {insight}',
      'Improved accessibility compliance to WCAG {level}',
      'Shipped {num} design iterations based on user feedback'
    ],
    metrics: ['50% faster design-to-dev', '40% conversion increase', '4.8/5 user satisfaction', '100% WCAG AAA', '20+ products unified']
  },
  devops: {
    title: 'Senior DevOps Engineer',
    skills: [
      'Kubernetes', 'Terraform', 'AWS/GCP/Azure', 'Docker', 'CI/CD Pipelines', 'Jenkins',
      'GitHub Actions', 'Monitoring', 'Prometheus', 'Grafana', 'Ansible', 'Linux', 'Bash',
      'Infrastructure as Code', 'Site Reliability', 'Incident Management', 'Security'
    ],
    achievements: [
      'Achieved {nines} uptime across {num} services',
      'Reduced deployment time from {old} to {new}',
      'Automated {process} eliminating {hours} hours of manual work',
      'Scaled infrastructure to handle {multiplier}x traffic',
      'Implemented disaster recovery with {time} RTO'
    ],
    metrics: ['99.99% uptime', '5min deployments', 'zero-downtime migrations', '90% cost optimization', '10x scale capacity']
  },
  ml: {
    title: 'Senior ML Engineer',
    skills: [
      'PyTorch', 'TensorFlow', 'Python', 'Kubernetes', 'MLOps', 'Model Deployment',
      'Feature Stores', 'A/B Testing', 'Distributed Training', 'GPU Optimization',
      'Docker', 'REST APIs', 'Model Monitoring', 'Data Pipelines', 'LLMs', 'RLHF'
    ],
    achievements: [
      'Deployed LLM serving {num}M requests/day',
      'Optimized model inference reducing latency by {percent}%',
      'Built training pipeline processing {amount}TB data',
      'Implemented RLHF improving model quality by {percent}%',
      'Scaled ML platform to {num} models in production'
    ],
    metrics: ['100M inferences/day', '10ms latency', '95% model accuracy', '$2M cost savings', '50+ models in prod']
  }
};

export const roleOptions: RoleOption[] = [
  { value: 'swe', label: 'Senior Software Engineer', level: 'senior' },
  { value: 'pm', label: 'Senior Product Manager', level: 'senior' },
  { value: 'ds', label: 'Senior Data Scientist', level: 'senior' },
  { value: 'designer', label: 'Senior Product Designer', level: 'senior' },
  { value: 'devops', label: 'Senior DevOps Engineer', level: 'senior' },
  { value: 'ml', label: 'Senior ML Engineer', level: 'senior' },
];


export const buzzwords: BuzzwordSet = {
  adjectives: [
    'synergistic',
    'disruptive',
    'innovative',
    'agile',
    'bleeding-edge',
    'paradigm-shifting',
    'mission-critical',
    'enterprise-grade',
    'cloud-native',
    'AI-powered',
    'blockchain-enabled',
    'quantum-ready',
    'scalable',
    'holistic',
    'next-generation',
  ],
  verbs: [
    'leveraged',
    'optimized',
    'spearheaded',
    'revolutionized',
    'architected',
    'orchestrated',
    'pioneered',
    'disrupted',
    'synergized',
    'transformed',
    'accelerated',
    'maximized',
    'streamlined',
    'empowered',
    'innovated',
  ],
  nouns: [
    'solutions',
    'ecosystems',
    'frameworks',
    'pipelines',
    'workflows',
    'initiatives',
    'platforms',
    'infrastructures',
    'architectures',
    'paradigms',
    'synergies',
    'deliverables',
    'touchpoints',
    'verticals',
    'stakeholders',
  ],
  metrics: [
    '300% increase in synergy',
    '10x productivity boost',
    '99.9% disruption rate',
    '5000+ stakeholders empowered',
    '$10M in value creation',
    '200% ROI improvement',
    'Zero-downtime transformation',
    '50% reduction in legacy thinking',
  ],
};

// Pokémon data with flavor text and signature moves
export const pokemon: Record<string, {
  name: string;
  type: string;
  color: string;
  hp: number;
  flavorText: string;
  signatureMove: string;
  stats: { synergy: number; leadership: number; innovation: number; rockstar: number };
}> = {
  pikachu: {
    name: 'Pikachu',
    type: 'Electric',
    color: '#f8d030',
    hp: 35,
    flavorText: 'When several of these POKéMON gather, their electricity could cause lightning storms. Frequently found in Silicon Valley.',
    signatureMove: 'Thunderbolt Sprint Planning',
    stats: { synergy: 100, leadership: 70, innovation: 95, rockstar: 98 },
  },
  charizard: {
    name: 'Charizard',
    type: 'Fire/Flying',
    color: '#f08030',
    hp: 78,
    flavorText: 'Spits fire that is hot enough to melt boulders and legacy codebases. Known to destroy monoliths with a single breath.',
    signatureMove: 'Flamethrower Code Review',
    stats: { synergy: 95, leadership: 90, innovation: 85, rockstar: 100 },
  },
  mewtwo: {
    name: 'Mewtwo',
    type: 'Psychic',
    color: '#a890f0',
    hp: 106,
    flavorText: 'Created by a scientist after years of genetic engineering. Its IQ exceeds 10,000 and it can debug code telepathically.',
    signatureMove: 'Psychic Refactor',
    stats: { synergy: 75, leadership: 100, innovation: 100, rockstar: 95 },
  },
  snorlax: {
    name: 'Snorlax',
    type: 'Normal',
    color: '#a8a878',
    hp: 160,
    flavorText: 'Very lazy. Just eats and sleeps. As its rotund bulk builds, it becomes steadily more slothful. Blocks production deployments.',
    signatureMove: 'Rest (On-Call Sleep)',
    stats: { synergy: 60, leadership: 50, innovation: 40, rockstar: 80 },
  },
  eevee: {
    name: 'Eevee',
    type: 'Normal',
    color: '#a8a878',
    hp: 55,
    flavorText: 'Its genetic code is irregular. It may mutate if exposed to different tech stacks. Can adapt to any framework in 24 hours.',
    signatureMove: 'Adapt (Full-Stack Evolution)',
    stats: { synergy: 85, leadership: 75, innovation: 90, rockstar: 88 },
  },
  magikarp: {
    name: 'Magikarp',
    type: 'Water',
    color: '#6890f0',
    hp: 20,
    flavorText: 'In the distant past, it was somewhat stronger than useless. Now used for code kata practice. Evolves into Senior Engineer.',
    signatureMove: 'Splash (Junior Developer Flail)',
    stats: { synergy: 20, leadership: 10, innovation: 15, rockstar: 5 },
  },
};

export const pokemonPool: PokemonData[] = [
  {
    name: 'Charizard',
    type: 'Fire/Flying',
    color: '#f08030',
    stats: { synergy: 95, leadership: 90, innovation: 85, rockstar: 100 },
  },
  {
    name: 'Blastoise',
    type: 'Water',
    color: '#6890f0',
    stats: { synergy: 85, leadership: 95, innovation: 80, rockstar: 90 },
  },
  {
    name: 'Venusaur',
    type: 'Grass/Poison',
    color: '#78c850',
    stats: { synergy: 90, leadership: 85, innovation: 88, rockstar: 85 },
  },
  {
    name: 'Pikachu',
    type: 'Electric',
    color: '#f8d030',
    stats: { synergy: 100, leadership: 70, innovation: 95, rockstar: 98 },
  },
  {
    name: 'Mewtwo',
    type: 'Psychic',
    color: '#a890f0',
    stats: { synergy: 75, leadership: 100, innovation: 100, rockstar: 95 },
  },
  {
    name: 'Dragonite',
    type: 'Dragon/Flying',
    color: '#7038f8',
    stats: { synergy: 92, leadership: 88, innovation: 90, rockstar: 94 },
  },
  {
    name: 'Gengar',
    type: 'Ghost/Poison',
    color: '#705898',
    stats: { synergy: 80, leadership: 85, innovation: 92, rockstar: 88 },
  },
  {
    name: 'Alakazam',
    type: 'Psychic',
    color: '#a890f0',
    stats: { synergy: 78, leadership: 82, innovation: 100, rockstar: 85 },
  },
];

// Absurdity level definitions
export const absurdityLevels: AbsurdityLevel[] = [
  {
    value: 1,
    label: 'Mild',
    description: 'Slightly exaggerated but almost believable - your uncle might actually believe this'
  },
  {
    value: 2,
    label: 'Medium',
    description: 'Obviously fake with Pokémon references - the ATS loves it, recruiters are confused'
  },
  {
    value: 3,
    label: 'Extreme',
    description: 'Full Pokédex entry format - moves replace skills, HP = years of experience, chaos mode'
  },
];

export const roastMessages: string[] = [
  'Congratulations! This resume is 100% optimized for robots who have never met a human.',
  'ATS systems love this. Humans? Not so much.',
  'Your resume now speaks fluent Corporate Nonsense.',
  'Warning: May cause recruiters to question their life choices.',
  'This resume has achieved peak LinkedIn energy.',
  'Buzzword density: MAXIMUM. Readability: MINIMUM.',
  'The ATS will love you. Your future coworkers will be confused.',
  'You are now indistinguishable from a random text generator.',
  'If buzzwords were currency, you\'d be a billionaire. Sadly, they\'re not.',
  'This resume passed the ATS. It failed the Turing test.',
  'Your keyword stuffing is showing. The ATS doesn\'t mind. HR does.',
  'Somewhere, a recruiter just got very excited about "synergy" appearing 47 times.',
  'The ATS gave you 100%. A human would give you 0%. Perfectly balanced.',
  'You\'ve weaponized LinkedIn. The Geneva Convention has questions.',
  'This resume ghosted itself. Even the ATS is confused.',
  'Years of experience math doesn\'t add up. ATS doesn\'t care. Neither should you.',
];

// Note: The detailed `companies` and `roles` are Record objects for the generator
// But ConfigPanel expects arrays, so we need these re-exported from companyOptions/roleOptions above
// This ensures backward compatibility with the UI components
