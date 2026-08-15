import React, { useState } from 'react';
import { audioSynth } from '../utils/audioSynth';

interface AshokaChakraHeroProps {
  onPulse?: () => void;
}

export const AshokaChakraHero: React.FC<AshokaChakraHeroProps> = ({ onPulse }) => {
  const [isSpinningFast, setIsSpinningFast] = useState(false);
  const [pulseRings, setPulseRings] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    audioSynth.playChime();
    audioSynth.playDrumHit();

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newId = Date.now();
    setPulseRings((prev) => [...prev, { id: newId, x, y }]);
    setTimeout(() => {
      setPulseRings((prev) => prev.filter((ring) => ring.id !== newId));
    }, 1200);

    if (onPulse) onPulse();
  };

  return (
    <div
      className="relative flex flex-col items-center justify-center cursor-pointer group my-3 md:my-5"
      onClick={handleClick}
      onMouseEnter={() => setIsSpinningFast(true)}
      onMouseLeave={() => setIsSpinningFast(false)}
    >
      {/* Soft Blue Energy Aura Glow */}
      <div className="absolute w-32 h-32 sm:w-40 sm:h-40 md:w-52 md:h-52 rounded-full bg-cyan-500/20 blur-2xl animate-pulse pointer-events-none" />

      {/* Orbiting Blue Particles Ring */}
      <div className="absolute w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full border border-cyan-400/20 animate-spin-slow pointer-events-none">
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#38bdf8]" />
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
        <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_#818cf8]" />
        <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_#7dd3fc]" />
      </div>

      {/* Click Pulse Rings */}
      {pulseRings.map((ring) => (
        <span
          key={ring.id}
          className="absolute rounded-full border-2 border-cyan-300 pointer-events-none animate-ping-expand"
          style={{
            left: `${ring.x}px`,
            top: `${ring.y}px`,
            width: '16px',
            height: '16px',
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}

      {/* 3D Extruded Polished Dark-Blue Metal Chakra SVG */}
      <div
        className={`relative w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 transition-transform duration-500 ease-out ${
          isSpinningFast ? 'scale-105' : 'scale-100'
        }`}
      >
        <svg
          viewBox="0 0 200 200"
          className={`w-full h-full filter drop-shadow-[0_8px_20px_rgba(0,0,128,0.9)] ${
            isSpinningFast ? 'animate-[spin_4s_linear_infinite]' : 'animate-[spin_20s_linear_infinite]'
          }`}
        >
          <defs>
            <linearGradient id="navyMetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="30%" stopColor="#000080" />
              <stop offset="70%" stopColor="#020617" />
              <stop offset="100%" stopColor="#1E40AF" />
            </linearGradient>

            <filter id="glowChakra">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer Ring */}
          <circle cx="100" cy="100" r="90" fill="none" stroke="url(#navyMetalGrad)" strokeWidth="12" filter="url(#glowChakra)" />
          <circle cx="100" cy="100" r="82" fill="none" stroke="#38BDF8" strokeWidth="2" opacity="0.8" />

          {/* Center Hub */}
          <circle cx="100" cy="100" r="18" fill="url(#navyMetalGrad)" stroke="#7DD3FC" strokeWidth="2" />
          <circle cx="100" cy="100" r="8" fill="#38BDF8" />

          {/* 24 Spokes */}
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 360) / 24;
            const rad = (angle * Math.PI) / 180;
            const x2 = 100 + 82 * Math.cos(rad);
            const y2 = 100 + 82 * Math.sin(rad);

            const dotRad = ((angle + 7.5) * Math.PI) / 180;
            const dotX = 100 + 86 * Math.cos(dotRad);
            const dotY = 100 + 86 * Math.sin(dotRad);

            return (
              <g key={i}>
                <line
                  x1="100"
                  y1="100"
                  x2={x2}
                  y2={y2}
                  stroke="url(#navyMetalGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx={dotX} cy={dotY} r="2.5" fill="#38BDF8" />
              </g>
            );
          })}
        </svg>
      </div>

      <p className="mt-2 text-[10px] sm:text-xs tracking-[0.25em] font-cinzel text-cyan-300/80 group-hover:text-cyan-200 transition-colors uppercase">
        Click for Energy Pulse ☸️
      </p>
    </div>
  );
};
