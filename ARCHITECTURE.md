# ATS Destroyer 9000 - Architecture Documentation

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout with metadata and fonts
│   ├── page.tsx          # Main landing page (fully wired with state)
│   └── globals.css       # Tailwind + custom CSS variables
├── components/
│   ├── Header.tsx        # Logo, title, subtitle (placeholder)
│   ├── StatsBar.tsx      # Fake vanity metrics display (placeholder)
│   ├── ConfigPanel.tsx   # Company/role/absurdity selectors (placeholder)
│   ├── GenerateButton.tsx # Pokéball-themed CTA button (placeholder)
│   ├── ResumeCard.tsx    # Pokémon card resume output (placeholder)
│   ├── ATSScoreBar.tsx   # Animated 100% ATS score bar (placeholder)
│   ├── RoastBox.tsx      # Sarcastic ATS commentary (placeholder)
│   └── Footer.tsx        # Disclaimer text (placeholder)
├── lib/
│   ├── generator.ts      # Resume generation logic (placeholder for Backend)
│   ├── data.ts           # All company/role/pokemon datasets (complete)
│   └── types.ts          # TypeScript interfaces (complete)
└── hooks/
    └── useResumeGenerator.ts # Custom hook for state management (complete)
```

## Key Technologies

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations (installed, ready to use)
- **@radix-ui/react-select** for accessible selects (installed)
- **lucide-react** for icons (installed)
- **canvas-confetti** for celebratory effects (installed)

## State Management

The application uses a custom React hook `useResumeGenerator` that manages:
- Configuration state (company, role, absurdity level)
- Generated resume data
- Loading states
- Vanity metrics (fake stats that increment on each generation)

## Data Layer

### Types (`lib/types.ts`)
Complete TypeScript interfaces for:
- `PokemonData` - Pokémon stats and attributes
- `GeneratedResume` - Full resume structure
- `GeneratorConfig` - User input configuration
- `CompanyOption`, `RoleOption`, `AbsurdityLevel` - Select options
- `BuzzwordSet` - Categorized corporate buzzwords
- `StatsData` - Vanity metrics structure

### Data (`lib/data.ts`)
Pre-populated datasets:
- 8 companies with industries
- 8 job roles with levels
- 3 absurdity levels
- Extensive buzzword library (adjectives, verbs, nouns, metrics)
- 8 Pokémon with stats and colors
- Sarcastic roast messages

## Component Architecture

All components accept props defined by TypeScript interfaces. Components are currently placeholders with basic implementations. The UI/Design team will enhance them with:
- Framer Motion animations
- Pokéball-themed styling
- Advanced Tailwind layouts
- Interactive micro-interactions

## Main Page Flow

1. User lands on page
2. Sees Header + StatsBar (vanity metrics)
3. Configures resume via ConfigPanel
4. Clicks GenerateButton (disabled until valid config)
5. Hook generates resume and updates stats
6. Results render: ATSScoreBar → ResumeCard → RoastBox
7. Footer provides disclaimer

## Next Steps for Other Agents

### Backend Agent (Task #3)
- Implement `generateResume()` logic in `lib/generator.ts`
- Create intelligent buzzword combination algorithms
- Map Pokémon selection to job characteristics
- Generate contextual experience bullets
- Create absurdity-scaled content

### UI/Designer Agent (Task #2)
- Enhance all components in `components/` with Framer Motion
- Create Pokéball-themed button animations
- Design Pokémon card styling
- Add confetti effects on generation
- Implement responsive layouts
- Add loading states and transitions

### QA Agent (Task #4)
- Test TypeScript type safety
- Verify state management flows
- Check responsive design
- Validate data integrity
- Test edge cases in configuration
- Ensure deployment readiness

## Installation & Development

```bash
cd ats-destroyer
npm install
npm run dev
```

The project is fully scaffolded and ready for parallel development by specialized agents.
