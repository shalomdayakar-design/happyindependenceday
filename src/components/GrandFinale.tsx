import React from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

export const GrandFinale: React.FC = () => {
  const triggerFinaleFireworks = () => {
    audioSynth.playCelebrationFinale();
  };

  return (
    <section className="relative py-16 md:py-24 px-3 md:px-4 text-center z-10 bg-gradient-to-b from-transparent via-slate-950/90 to-black overflow-hidden border-t border-amber-500/20">
      {/* Volumetric Light Rays Overlay */}
      <div className="absolute inset-0 bg-radial from-amber-500/15 via-cyan-500/5 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
        {/* Animated Glowing Crest */}
        <div
          onClick={triggerFinaleFireworks}
          className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-full border-2 sm:border-4 border-amber-400/80 p-2 flex items-center justify-center cursor-pointer shadow-[0_0_50px_rgba(245,158,11,0.6)] group mb-6 hover:scale-105 transition-transform"
        >
          {/* Spinning Chakra Inner */}
          <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_15s_linear_infinite]">
            <circle cx="50" cy="50" r="44" fill="none" stroke="#38BDF8" strokeWidth="4" />
            <circle cx="50" cy="50" r="10" fill="#000080" />
            {Array.from({ length: 24 }).map((_, i) => (
              <line
                key={i}
                x1="50"
                y1="50"
                x2={50 + 44 * Math.cos((i * 360 * Math.PI) / (24 * 180))}
                y2={50 + 44 * Math.sin((i * 360 * Math.PI) / (24 * 180))}
                stroke="#38BDF8"
                strokeWidth="2"
              />
            ))}
          </svg>
        </div>

        <span className="text-[10px] sm:text-xs font-cinzel tracking-[0.3em] text-amber-300 uppercase mb-3">
          GRAND NATIONAL FINALE
        </span>

        <h1 className="text-3xl sm:text-6xl md:text-8xl font-black font-cinzel text-metallic-gold tracking-widest drop-shadow-[0_10px_25px_rgba(255,215,0,0.8)]">
          🇮🇳 JAI HIND 🇮🇳
        </h1>

        <h2 className="text-xl sm:text-3xl md:text-5xl font-bold font-cinzel text-metallic-saffron tracking-wider mt-2 sm:mt-4">
          VANDE MATARAM
        </h2>

        <p className="mt-4 sm:mt-6 text-base sm:text-2xl md:text-3xl font-cinzel text-metallic-white tracking-widest">
          HAPPY 80TH INDEPENDENCE DAY! 🎆
        </p>

        <button
          onClick={triggerFinaleFireworks}
          className="btn-metallic-gold mt-6 sm:mt-8 px-6 py-3.5 sm:px-9 sm:py-4 rounded-full text-xs sm:text-base md:text-lg flex items-center gap-2 cursor-pointer shadow-[0_0_30px_rgba(245,158,11,0.6)]"
        >
          <Sparkles className="w-5 h-5 text-amber-950 animate-spin" />
          <span>LAUNCH GRAND CELEBRATION FINALE</span>
          <Heart className="w-5 h-5 text-rose-900 fill-rose-900" />
        </button>

        <p className="mt-12 text-[10px] sm:text-xs font-cinzel text-slate-500 tracking-widest">
          CRAFTED WITH PATRIOTIC PASSION FOR INDIA AT 80 🇮🇳
        </p>
      </div>
    </section>
  );
};
