'use client';

import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

interface GenerateButtonProps {
  onClick: () => void;
  disabled: boolean;
  isGenerating: boolean;
}

export function GenerateButton({ onClick, disabled, isGenerating }: GenerateButtonProps) {
  const handleClick = () => {
    onClick();

    // Confetti burst on generate
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFCB05', '#E3350D', '#006FC9', '#39FF14', '#00F0FF'],
    });
  };

  return (
    <div className="flex justify-center mb-8">
      <motion.button
        onClick={handleClick}
        disabled={disabled || isGenerating}
        whileHover={{ scale: disabled ? 1 : 1.05 }}
        whileTap={{ scale: disabled ? 1 : 0.95 }}
        className={`
          pokeball-button
          relative
          bg-[var(--poke-red)]
          text-white
          font-bold
          py-4 px-8 md:py-5 md:px-12
          text-lg md:text-xl
          shadow-xl
          border-4 border-white
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-2xl cursor-pointer'}
          ${isGenerating ? 'animate-pulse' : ''}
        `}
        style={{
          fontFamily: 'var(--font-space-mono)',
          animation: isGenerating ? 'pulse-glow 1.5s ease-in-out infinite' : undefined,
        }}
      >
        {/* Center white band (pokéball) */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-white transform -translate-y-1/2 z-0" />

        {/* Center circle button */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full border-4 border-black z-10" />

        {/* Button text */}
        <span className="relative z-20">
          {isGenerating ? (
            <>
              <span className="inline-block animate-spin mr-2">⚡</span>
              GENERATING...
            </>
          ) : (
            <>▶ GENERATE RESUME</>
          )}
        </span>
      </motion.button>
    </div>
  );
}
