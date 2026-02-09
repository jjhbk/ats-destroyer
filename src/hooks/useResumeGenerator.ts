'use client';

import { useState, useCallback } from 'react';
import { GeneratedResume, GeneratorConfig, StatsData } from '@/lib/types';
import { generateResume } from '@/lib/generator';

export function useResumeGenerator() {
  const [config, setConfig] = useState<GeneratorConfig>({
    company: '',
    role: '',
    absurdity: 2,
  });

  const [generatedResume, setGeneratedResume] = useState<GeneratedResume | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const [stats, setStats] = useState<StatsData>({
    applicationsDestroyed: 42069,
    atsSystemsPwned: 1337,
    recruitersMindBlown: 9001,
    buzzwordsGenerated: 999999,
  });

  const updateConfig = useCallback((updates: Partial<GeneratorConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  }, []);

  const generate = useCallback(async () => {
    if (!config.company || !config.role) {
      return;
    }

    setIsGenerating(true);

    // Simulate generation delay for UX - build suspense!
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const resume = generateResume(config);
    setGeneratedResume(resume);

    // Update stats
    setStats((prev) => ({
      applicationsDestroyed: prev.applicationsDestroyed + 1,
      atsSystemsPwned: prev.atsSystemsPwned + Math.floor(Math.random() * 3),
      recruitersMindBlown: prev.recruitersMindBlown + Math.floor(Math.random() * 5),
      buzzwordsGenerated: prev.buzzwordsGenerated + Math.floor(Math.random() * 50),
    }));

    setIsGenerating(false);
  }, [config]);

  const canGenerate = config.company && config.role;

  return {
    config,
    updateConfig,
    generatedResume,
    isGenerating,
    generate,
    canGenerate,
    stats,
  };
}
