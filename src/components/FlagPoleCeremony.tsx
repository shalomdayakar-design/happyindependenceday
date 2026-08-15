import React, { useState } from 'react';
import { Sparkles, Flag } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';
import { ThreeDFlagCanvas } from './ThreeDFlagCanvas';

interface FlagPoleCeremonyProps {
  onStartCeremony: () => void;
}

export const FlagPoleCeremony: React.FC<FlagPoleCeremonyProps> = ({ onStartCeremony }) => {
  const [isHoisting, setIsHoisting] = useState(false);
  const [hoistProgress, setHoistProgress] = useState(0);
  const [showJaiHindText, setShowJaiHindText] = useState(false);

  const triggerHoisting = () => {
    if (isHoisting) return;
    setIsHoisting(true);

    audioSynth.playWhoosh();
    audioSynth.playFanfare();

    onStartCeremony();

    let startTime: number | null = null;
    const duration = 3000;

    const animateProgress = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setHoistProgress(progress);

      if (progress < 1) {
        requestAnimationFrame(animateProgress);
      } else {
        setShowJaiHindText(true);
        audioSynth.playCelebrationFinale();
      }
    };

    requestAnimationFrame(animateProgress);
  };

  return (
    <div className="relative flex flex-col items-center justify-center my-6 md:my-10 z-10 w-full px-2 sm:px-4">
      {/* Cinematic Jai Hind & Vande Mataram Reveal Overlay */}
      {showJaiHindText && (
        <div className="absolute -top-16 sm:-top-20 flex flex-col items-center text-center animate-fade-in-up z-20 pointer-events-none px-2">
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-extrabold font-cinzel text-metallic-gold tracking-widest filter drop-shadow-[0_10px_25px_rgba(255,215,0,0.8)]">
            JAI HIND 🇮🇳
          </h2>
          <p className="mt-1 sm:mt-2 text-xl sm:text-3xl md:text-4xl font-bold font-cinzel text-metallic-saffron tracking-wider">
            VANDE MATARAM
          </p>
        </div>
      )}

      {/* Flag & Pole Assembly */}
      <div className="relative flex flex-col items-center">
        {/* Finial / Gold Spear Top */}
        <div className="w-4 sm:w-5 h-7 sm:h-9 bg-gradient-to-b from-yellow-100 via-amber-400 to-amber-600 rounded-t-full shadow-[0_0_15px_#f59e0b] border border-amber-200 z-10" />

        {/* Brushed Steel Flagpole */}
        <div className="relative w-3.5 sm:w-4 md:w-5 h-60 sm:h-72 md:h-[380px] bg-gradient-to-r from-slate-400 via-slate-100 to-slate-600 rounded-sm shadow-[0_0_12px_rgba(255,255,255,0.3)] border-x border-slate-300">
          {/* Animated Rope */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-amber-200/60 ${
              isHoisting ? 'animate-pulse' : ''
            }`}
          />

          {/* Floating 3D Satin Flag */}
          <div
            className="absolute left-full top-2 -translate-y-2 transition-all duration-700 ease-out origin-left"
            style={{
              transform: `translateY(${(1 - hoistProgress) * 160}px)`,
            }}
          >
            <ThreeDFlagCanvas hoistProgress={hoistProgress} />
          </div>
        </div>

        {/* Pedestal Base with Engraved "SATYAMEVA JAYATE" */}
        <div className="relative flex flex-col items-center mt-[-3px]">
          {/* Tier 1 Metallic Ring */}
          <div className="w-20 sm:w-28 md:w-32 h-3.5 bg-gradient-to-r from-amber-600 via-yellow-300 to-amber-700 rounded-t-lg border-t border-yellow-200 shadow-md" />
          
          {/* Main Stone / Dark Metal Pedestal Block */}
          <div className="w-44 sm:w-60 md:w-72 h-16 sm:h-20 md:h-22 bg-gradient-to-b from-slate-900 via-slate-950 to-black rounded-lg border-2 border-amber-400/40 shadow-[0_15px_30px_rgba(0,0,0,0.9),_inset_0_2px_4px_rgba(255,215,0,0.3)] flex flex-col items-center justify-center p-2 relative overflow-hidden">
            {/* Pedestal Metallic Highlight Shimmer */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/10 to-transparent -translate-x-full animate-[shineSweep_6s_infinite]" />

            {/* Engraving: SATYAMEVA JAYATE */}
            <span className="text-xs sm:text-base md:text-lg font-black font-cinzel text-metallic-gold tracking-[0.2em] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] uppercase text-center border-b border-amber-500/30 pb-0.5">
              सत्यमेव जयते
            </span>
            <span className="text-[9px] sm:text-[10px] md:text-xs font-semibold font-cinzel text-amber-200/80 tracking-[0.2em] mt-0.5">
              SATYAMEVA JAYATE
            </span>
          </div>

          {/* Pedestal Base Tier */}
          <div className="w-52 sm:w-68 md:w-80 h-4 bg-gradient-to-r from-amber-800 via-amber-500 to-amber-900 rounded-b-lg border-t border-amber-400/30 shadow-xl" />
        </div>
      </div>

      {/* Flag Hoisting Button */}
      <div className="mt-6 flex flex-col items-center">
        <button
          onClick={triggerHoisting}
          disabled={isHoisting}
          className="btn-metallic-gold px-6 py-3 sm:px-8 sm:py-4 rounded-full text-sm sm:text-lg md:text-xl flex items-center gap-2.5 cursor-pointer group shadow-[0_0_25px_rgba(245,158,11,0.5)]"
        >
          <Flag className={`w-5 h-5 sm:w-6 sm:h-6 text-amber-950 ${isHoisting ? 'animate-bounce' : 'group-hover:rotate-12'} transition-transform`} />
          <span>{isHoisting ? 'TRICOLOR HOISTED 🇮🇳' : '🇮🇳 HOIST THE TRICOLOR'}</span>
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-900 group-hover:scale-125 transition-transform" />
        </button>

        <p className="mt-2 text-[10px] sm:text-xs text-slate-400 font-cinzel tracking-widest text-center px-4">
          Click to initiate the 80th Independence Day National Ceremony
        </p>
      </div>
    </div>
  );
};
