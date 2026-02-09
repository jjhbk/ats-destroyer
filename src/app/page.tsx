'use client';

import { useResumeGenerator } from '@/hooks/useResumeGenerator';
import { Header } from '@/components/Header';
import { StatsBar } from '@/components/StatsBar';
import { ConfigPanel } from '@/components/ConfigPanel';
import { GenerateButton } from '@/components/GenerateButton';
import { ResumeCard } from '@/components/ResumeCard';
import { ATSScoreBar } from '@/components/ATSScoreBar';
import { RoastBox } from '@/components/RoastBox';
import { Footer } from '@/components/Footer';

export default function Home() {
  const {
    config,
    updateConfig,
    generatedResume,
    isGenerating,
    generate,
    canGenerate,
    stats,
  } = useResumeGenerator();

  return (
    <main className="min-h-screen bg-[var(--bg-dark)] relative">
      <div className="container mx-auto px-4 py-8 max-w-6xl relative z-10">
        <Header />

        <StatsBar stats={stats} />

        <ConfigPanel config={config} onConfigChange={updateConfig} />

        <GenerateButton
          onClick={generate}
          disabled={!canGenerate}
          isGenerating={isGenerating}
        />

        {generatedResume && (
          <div className="space-y-8">
            <ATSScoreBar score={generatedResume.atsScore} />
            <ResumeCard resume={generatedResume} />
            <RoastBox />
          </div>
        )}

        <Footer />
      </div>
    </main>
  );
}
