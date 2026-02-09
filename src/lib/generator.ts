// Resume generation logic - ATS Destroyer 9000
import { GeneratorConfig, GeneratedResume, Move } from './types';
import { companies, roles, pokemon, roastMessages } from './data';

// Helper to get random element from array
function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Helper to get multiple random elements
function randomChoices<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// Helper to generate random number in range
function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Helper to replace placeholders in templates
function fillTemplate(template: string, values: Record<string, string | number>): string {
  let result = template;
  for (const [key, value] of Object.entries(values)) {
    result = result.replace(`{${key}}`, String(value));
  }
  return result;
}

// Generate a satirical name based on Pokémon and absurdity level
function generateName(pokemonKey: string, absurdity: number): string {
  const pkmn = pokemon[pokemonKey];

  if (absurdity === 1) {
    // Mild: Professional sounding names
    const firstNames = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Quinn', 'Blake'];
    const lastNames = ['Chen', 'Smith', 'Kumar', 'Rodriguez', 'Kim', 'Patel', 'Johnson', 'Williams'];
    return `${randomChoice(firstNames)} ${randomChoice(lastNames)}`;
  } else if (absurdity === 2) {
    // Medium: Pokémon-inspired but corporate
    const prefixes = ['Chad', 'Brad', 'Tad', 'Max', 'Rex', 'Brock', 'Ash'];
    const suffixes = ['Kubernetes', 'Dockerson', 'Cloudworth', 'Microservice', 'Agilestein', 'Scrum'];
    return `${randomChoice(prefixes)} ${randomChoice(suffixes)}`;
  } else {
    // Extreme: Full Pokémon names with absurd additions
    const titles = ['McThunderface', 'von Synergy', 'de Disruption', 'the Agile', 'Scrummaster', 'PhD MBA'];
    return `${pkmn.name} ${randomChoice(titles)}`;
  }
}

// Generate type based on Pokémon type and role
function generateType(pokemonKey: string, roleKey: string, absurdity: number): string {
  const pkmn = pokemon[pokemonKey];
  const role = roles[roleKey];

  if (absurdity === 1) {
    return role.title;
  } else if (absurdity === 2) {
    return `${pkmn.type} / ${role.title}`;
  } else {
    return `${pkmn.type} Type`;
  }
}

// Generate 4 moves (skills as Pokémon moves)
function generateMoves(roleKey: string, companyKey: string, absurdity: number): Move[] {
  const role = roles[roleKey];
  const company = companies[companyKey];

  if (absurdity === 1) {
    // Mild: Just list skills normally
    const skills = randomChoices(role.skills, 4);
    return skills.map(skill => ({
      name: skill,
      type: 'Professional',
      damage: 'High Impact'
    }));
  } else if (absurdity === 2) {
    // Medium: Skills with Pokémon move flavor
    const skills = randomChoices(role.skills, 4);
    const moveTypes = ['Technical', 'Strategic', 'Leadership', 'Innovation'];
    return skills.map((skill, i) => ({
      name: `${skill} Strike`,
      type: moveTypes[i % moveTypes.length],
      damage: `${randomInt(70, 120)} BP`
    }));
  } else {
    // Extreme: Full Pokémon move names
    const movePrefixes = ['Hyper', 'Mega', 'Ultra', 'Giga'];
    const skills = randomChoices([...role.skills, ...company.buzzwords], 4);
    const moveTypes = ['Normal', 'Tech', 'Synergy', 'Disruption'];
    return skills.map((skill, i) => ({
      name: `${randomChoice(movePrefixes)} ${skill}`,
      type: moveTypes[i % moveTypes.length],
      damage: `${randomInt(100, 200)} BP (Super Effective!)`
    }));
  }
}

// Generate ATS keywords (intentionally over-stuffed)
function generateKeywords(roleKey: string, companyKey: string, absurdity: number): string[] {
  const role = roles[roleKey];
  const company = companies[companyKey];

  const baseKeywords = [...role.skills, ...company.buzzwords];

  if (absurdity === 1) {
    // Mild: 12-15 keywords, somewhat reasonable
    return randomChoices(baseKeywords, randomInt(12, 15));
  } else if (absurdity === 2) {
    // Medium: 15-20 keywords with some repetition
    const keywords = randomChoices(baseKeywords, randomInt(15, 18));
    // Add some duplicates with variations
    keywords.push(`Advanced ${randomChoice(role.skills)}`);
    keywords.push(`Expert ${randomChoice(role.skills)}`);
    return keywords;
  } else {
    // Extreme: 20+ keywords with aggressive stuffing
    const keywords = randomChoices(baseKeywords, 20);
    const duplicates = randomChoices(role.skills, 5);
    duplicates.forEach(skill => {
      keywords.push(`Advanced ${skill}`);
      keywords.push(`Expert ${skill}`);
      keywords.push(`Senior ${skill}`);
    });
    return keywords;
  }
}

// Generate experience bullets with comprehensive hallucinated work history
function generateExperience(roleKey: string, companyKey: string, absurdity: number): string[] {
  const role = roles[roleKey];
  const company = companies[companyKey];

  if (absurdity === 1) {
    // Mild: Slightly exaggerated but believable - generate 8-10 comprehensive bullets
    const experiences: string[] = [];

    // Technical achievement templates with variety
    const technicalAchievements = [
      `Led migration of ${randomChoice(['monolithic application', 'legacy system', 'outdated infrastructure', 'legacy codebase'])} to ${randomChoice(['microservices architecture', 'cloud-native platform', 'modern tech stack', 'containerized environment'])}, reducing deployment time by ${randomInt(60, 85)}% and improving system reliability to ${randomChoice(['99.9%', '99.95%', '99.99%'])} uptime`,
      `Architected and deployed ${randomChoice(['distributed system', 'real-time data pipeline', 'high-performance API', 'scalable platform'])} processing ${randomInt(10, 100)}${randomChoice(['M', 'M'])} ${randomChoice(['requests', 'events', 'transactions'])} per day with p${randomChoice([95, 99])} latency under ${randomInt(20, 150)}ms`,
      `Optimized ${randomChoice(['database queries', 'API endpoints', 'batch processing', 'search algorithms'])} achieving ${randomInt(3, 8)}x performance improvement and reducing ${randomChoice(['infrastructure costs', 'server load', 'response times', 'resource consumption'])} by ${randomInt(40, 75)}%`,
      `Built ${randomChoice(['ML-powered', 'AI-driven', 'intelligent', 'automated'])} ${randomChoice(['recommendation system', 'fraud detection engine', 'personalization platform', 'analytics dashboard'])} that ${randomChoice(['increased revenue', 'improved conversion', 'enhanced engagement', 'drove growth'])} by ${randomInt(25, 200)}% ($${randomInt(2, 15)}M ${randomChoice(['annual impact', 'revenue increase', 'cost savings'])})`,
      `Implemented comprehensive ${randomChoice(['monitoring', 'observability', 'testing', 'security'])} infrastructure including ${randomChoice(['Prometheus + Grafana', 'ELK stack', 'distributed tracing', 'automated alerting'])}, reducing ${randomChoice(['incident detection time', 'MTTR', 'production bugs', 'downtime'])} by ${randomInt(50, 80)}%`,
    ];

    // Leadership & impact templates
    const leadershipAchievements = [
      `Mentored ${randomInt(5, 15)} ${randomChoice(['junior', 'mid-level', 'early-career'])} engineers, with ${randomInt(3, 8)} promoted to ${randomChoice(['senior', 'lead', 'staff'])} level within ${randomInt(12, 24)} months. Established ${randomChoice(['code review standards', 'best practices', 'engineering culture', 'technical guidelines'])} adopted ${randomChoice(['company-wide', 'across teams', 'organization-wide'])}`,
      `Led cross-functional team of ${randomInt(8, 25)} ${randomChoice(['engineers', 'developers', 'team members'])} across ${randomInt(2, 5)} time zones, delivering ${randomInt(15, 40)} major features with ${randomInt(95, 100)}% on-time delivery rate and ${randomChoice(['zero', 'minimal'])} production incidents`,
      `Drove technical strategy and roadmap for ${randomChoice(['core product', 'platform', 'infrastructure', 'API ecosystem'])}, influencing ${randomInt(3, 8)} product teams and impacting ${randomInt(1, 50)}${randomChoice(['M', 'M'])} ${randomChoice(['users', 'customers', 'daily active users'])}`,
    ];

    // Process improvement templates
    const processImprovements = [
      `Established ${randomChoice(['CI/CD pipeline', 'automated testing framework', 'deployment automation', 'DevOps practices'])} reducing deployment time from ${randomInt(60, 180)} minutes to ${randomInt(5, 15)} minutes and increasing release frequency from ${randomChoice(['weekly', 'bi-weekly', 'monthly'])} to ${randomChoice(['daily', 'multiple times daily', 'on-demand'])}`,
      `Championed ${randomChoice(['test-driven development', 'code quality initiatives', 'technical debt reduction', 'refactoring efforts'])} achieving ${randomInt(85, 95)}% code coverage and reducing production bugs by ${randomInt(55, 75)}%`,
      `Automated ${randomInt(70, 95)}% of ${randomChoice(['manual operations', 'deployment tasks', 'testing processes', 'infrastructure management'])}, saving ${randomInt(200, 800)} engineering hours per ${randomChoice(['quarter', 'month', 'sprint'])}`,
    ];

    // Innovation & recognition templates
    const innovationAchievements = [
      `Designed and patented ${randomChoice(['novel algorithm', 'innovative architecture', 'optimization technique', 'system design'])} for ${randomChoice(['distributed computing', 'data processing', 'real-time analytics', 'scalability'])}, ${randomChoice(['published in', 'presented at', 'featured in'])} ${randomChoice(['industry conference', 'tech summit', 'internal tech talks', 'engineering blog'])}`,
      `Received ${randomChoice(['"Excellence in Engineering" award', '"Innovation Award"', '"Tech Leader Award"', '"Outstanding Contributor" recognition'])} for ${randomChoice(['exceptional impact', 'technical innovation', 'leadership excellence', 'breakthrough contribution'])} on ${randomChoice(['critical systems', 'flagship products', 'infrastructure', 'platform architecture'])}`,
    ];

    // Combine and select 8-10 varied experiences
    const allTemplates = [
      ...technicalAchievements,
      ...leadershipAchievements,
      ...processImprovements,
      ...innovationAchievements,
    ];

    // Ensure variety by taking from different categories
    experiences.push(randomChoice(technicalAchievements));
    experiences.push(randomChoice(technicalAchievements));
    experiences.push(randomChoice(leadershipAchievements));
    experiences.push(randomChoice(processImprovements));
    experiences.push(randomChoice(technicalAchievements));
    experiences.push(randomChoice(leadershipAchievements));
    experiences.push(randomChoice(processImprovements));
    experiences.push(randomChoice(innovationAchievements));

    // Add 1-2 more random ones for total of 8-10
    if (Math.random() > 0.5) {
      experiences.push(randomChoice(allTemplates));
    }
    if (Math.random() > 0.3) {
      experiences.push(randomChoice(allTemplates));
    }

    return experiences;

  } else if (absurdity === 2) {
    // Medium: Pokémon references mixed with tech - 6-8 bullets
    const experiences = [];
    const buzzwords = randomChoices(company.buzzwords, 6);
    const skills = randomChoices(role.skills, 6);

    experiences.push(
      `⚡ Used ${skills[0]} to achieve ${randomInt(200, 420)}% improvement in ${buzzwords[0]}. It was super effective! Critical hit on ${randomChoice(['technical debt', 'legacy systems', 'performance bottlenecks'])}`
    );
    experiences.push(
      `🚀 Led team of ${randomInt(5, 12)} engineers to implement ${buzzwords[1]}, resulting in ${randomChoice(role.metrics)}. Team gained ${randomInt(5000, 15000)} XP`
    );
    experiences.push(
      `🎯 Evolved legacy ${randomChoice(['monolith', 'database', 'infrastructure', 'codebase'])} into ${randomChoice(['microservices', 'cloud-native', 'serverless', 'containerized'])} ${randomChoice(['architecture', 'platform', 'ecosystem'])}. Boss battle won. Gained ${randomInt(10000, 50000)} XP`
    );
    experiences.push(
      `💪 Architected ${buzzwords[2]} using ${skills[1]}, achieving ${randomChoice(role.metrics)}. ${randomChoice(['ATS', 'Production', 'Deployment', 'Release'])} used HARDEN. Defense rose sharply!`
    );
    experiences.push(
      `🏆 Trained ${randomInt(3, 8)} junior engineers who evolved into ${randomChoice(['senior developers', 'tech leads', 'architects'])}. Friendship level increased to MAX`
    );
    experiences.push(
      `⭐ Implemented ${buzzwords[3]} with ${skills[2]}, resulting in ${randomInt(50, 200)}% ${randomChoice(['revenue growth', 'performance gain', 'efficiency improvement', 'cost reduction'])}. Super effective against ${randomChoice(['competitors', 'legacy systems', 'technical debt'])}!`
    );

    if (Math.random() > 0.3) {
      experiences.push(
        `🎖️ Caught rare ${randomChoice(['Shiny Bug', 'Legendary Performance Issue', 'Mythical Race Condition'])} in production. Debugged on first attempt. ${randomChoice(['CEO', 'CTO', 'VP Engineering', 'Team Lead'])} wants to battle!`
      );
    }

    return experiences;

  } else {
    // Extreme: Full Pokémon battle format - 5-7 bullets
    const experiences = [];
    const moves = randomChoices([...role.skills, ...company.buzzwords], 7);

    experiences.push(
      `⚔️ WILD SENIOR ENGINEER appeared! Used ${moves[0].toUpperCase()}! Enemy ATS fainted! Gained ${randomInt(10000, 99999)} XP and $${randomInt(150, 300)}K salary boost!`
    );
    experiences.push(
      `💥 ${pokemon[randomChoice(Object.keys(pokemon)) as keyof typeof pokemon].name.toUpperCase()} used ${moves[1].toUpperCase()}! Critical hit! ${randomChoice(['PRODUCTION BUGS', 'TECHNICAL DEBT', 'LEGACY CODE', 'MONOLITH'])} took ${randomInt(500, 999)} damage and fainted!`
    );
    experiences.push(
      `🎯 Trainer deployed ${moves[2].toUpperCase()} + ${moves[3].toUpperCase()} combo! It was SUPER EFFECTIVE! ${randomChoice(['Revenue', 'Performance', 'Scalability', 'User Engagement'])} rose by ${randomInt(200, 500)}%!`
    );
    experiences.push(
      `🏅 ${randomChoice(['SCRUM MASTER', 'TECH LEAD', 'STAFF ENGINEER', 'PRINCIPAL ARCHITECT'])} used ${moves[4].toUpperCase()}! ${randomChoice(['Stakeholders', 'Product Managers', 'C-Suite Executives', 'Investors'])} are IMPRESSED! Received LinkedIn endorsement!`
    );
    experiences.push(
      `⚡ Used HYPER ${moves[5].toUpperCase()}! Team of ${randomInt(10, 50)} engineers confused! Agile Transformation succeeded anyway! Gained badge: "${randomChoice(['Synergy Master', 'Disruption Champion', 'Innovation Guru', 'Buzzword Elite'])}"`
    );

    if (Math.random() > 0.4) {
      experiences.push(
        `🔥 MEGA EVOLVED into ${randomChoice(['TECH LEAD', 'STAFF ENGINEER', 'SENIOR STAFF', 'PRINCIPAL'])}! Used ${moves[6].toUpperCase()}! All stats increased! On-call rotation avoided! It was super effective!`
      );
    }

    if (Math.random() > 0.5) {
      experiences.push(
        `🎖️ Defeated ELITE FOUR: ${randomChoice(['System Design', 'Behavioral Rounds', 'Whiteboard Coding', 'Architecture Review'])}! Became CHAMPION of ${randomChoice(['Leetcode', 'The Interview Circuit', 'Promotion Committee', 'Hiring Bar'])}! Hall of Fame Entry Unlocked!`
      );
    }

    return experiences;
  }
}

// Generate roast message
function generateRoast(companyKey: string, absurdity: number): string {
  const specificRoasts = [
    `This resume passed the ${companies[companyKey].name} ATS with flying colors. A human recruiter would reject it in 6 seconds.`,
    `Keyword stuffing level: ${absurdity === 3 ? 'MAXIMUM OVERDRIVE' : absurdity === 2 ? 'Peak LinkedIn' : 'Corporate Approved'}`,
    `Years of experience math: ${randomInt(3, 8)} years in ${randomInt(15, 25)} technologies released ${randomInt(2, 5)} years ago. ATS doesn't care.`,
    `Congratulations! You've automated your way out of talking to an actual human.`,
  ];

  return randomChoice([...roastMessages, ...specificRoasts]);
}

// Main resume generation function
export function generateResume(config: GeneratorConfig): GeneratedResume {
  const { company: companyKey, role: roleKey, absurdity } = config;

  // Randomly select a Pokémon
  const pokemonKeys = Object.keys(pokemon) as Array<keyof typeof pokemon>;
  const selectedPokemonKey = randomChoice(pokemonKeys);
  const selectedPokemon = pokemon[selectedPokemonKey];

  // Generate all fields
  const name = generateName(selectedPokemonKey, absurdity);
  const hp = absurdity === 3
    ? selectedPokemon.hp // Use actual Pokémon HP in extreme mode
    : randomInt(3, 12); // Years of experience in mild/medium mode

  const type = generateType(selectedPokemonKey, roleKey, absurdity);
  const typeBadgeColor = selectedPokemon.color;
  const title = absurdity === 3
    ? `Lv. ${randomInt(50, 100)} ${roles[roleKey].title}`
    : roles[roleKey].title;

  const companyName = companies[companyKey].name;
  const moves = generateMoves(roleKey, companyKey, absurdity);
  const keywords = generateKeywords(roleKey, companyKey, absurdity);
  const experience = generateExperience(roleKey, companyKey, absurdity);

  // ATS score is always 97-100
  const atsScore = randomInt(97, 100);

  // Generate roast
  const roast = generateRoast(companyKey, absurdity);

  // Extract just the move names for the UI's skills field
  const skills = moves.map(m => m.name);

  return {
    // Legacy fields for UI compatibility
    pokemon: {
      name: selectedPokemon.name,
      type: selectedPokemon.type,
      color: selectedPokemon.color,
      stats: selectedPokemon.stats,
    },
    company: companyName,
    role: roles[roleKey].title,
    skills,
    achievements: experience,
    atsScore,
    timestamp: new Date(),

    // New fields from Task #3 requirements
    name,
    hp,
    type,
    typeBadgeColor,
    title,
    moves,
    keywords,
    experience,
    roast,
  };
}
