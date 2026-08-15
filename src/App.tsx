import React, { useState, useEffect } from 'react';
import { SkyBackground } from './components/SkyBackground';
import { AshokaChakraHero } from './components/AshokaChakraHero';
import { FlagPoleCeremony } from './components/FlagPoleCeremony';
import { FireworksEngine } from './components/FireworksEngine';
import { PetalEngine } from './components/PetalEngine';
import { ParticleWorld } from './components/ParticleWorld';
import { FreedomFighters } from './components/FreedomFighters';
import { QuoteSection } from './components/QuoteSection';
import { WishCardGenerator } from './components/WishCardGenerator';
import { TributeWall } from './components/TributeWall';
import { GrandFinale } from './components/GrandFinale';
import { SoundControls } from './components/SoundControls';

export function App() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isScreenDark, setIsScreenDark] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleChakraPulse = () => {};

  const handleStartCeremony = () => {
    setIsScreenDark(true);
    setTimeout(() => setIsScreenDark(false), 5000);
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-slate-950 overflow-x-hidden w-full max-w-[100vw]">
      {/* 3D Background Sky & Parallax Stars */}
      <SkyBackground mouseX={mousePos.x} mouseY={mousePos.y} />

      {/* Global Particle Physics Engine */}
      <ParticleWorld mouseX={mousePos.x} mouseY={mousePos.y} />

      {/* Falling Flower Petal System */}
      <PetalEngine />

      {/* AAA Fireworks Layer */}
      <FireworksEngine autoLaunch={true} />

      {/* Ceremony Screen Dimming Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 pointer-events-none transition-opacity duration-1000 z-20 ${
          isScreenDark ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Floating Sound Toggle Widget */}
      <SoundControls />

      {/* HERO SECTION — GRAND CINEMATIC OPENING */}
      <header className="relative pt-8 sm:pt-12 md:pt-20 pb-8 px-3 sm:px-4 flex flex-col items-center justify-center text-center z-10 max-w-full">
        {/* Top Crest Tag */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border border-amber-400/40 bg-amber-500/10 backdrop-blur-md mb-4 sm:mb-6 shadow-[0_0_15px_rgba(245,158,11,0.25)]">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[10px] sm:text-xs font-cinzel tracking-[0.25em] text-amber-300 font-extrabold uppercase">
            80TH NATIONAL CELEBRATION CEREMONY
          </span>
        </div>

        {/* ULTRA-PREMIUM METALLIC TITLE */}
        <div className="max-w-5xl mx-auto space-y-1.5 mb-4 sm:mb-6 px-2">
          <h2 className="text-sm sm:text-2xl md:text-3xl font-extrabold font-cinzel text-metallic-saffron tracking-[0.25em] uppercase drop-shadow-[0_4px_15px_rgba(255,153,51,0.5)]">
            80 YEARS OF INDEPENDENCE
          </h2>

          <h1 className="text-4xl sm:text-7xl md:text-9xl font-black font-cinzel text-metallic-gold tracking-widest my-1 drop-shadow-[0_10px_35px_rgba(255,215,0,0.8)]">
            INDIA 🇮🇳
          </h1>

          <h3 className="text-base sm:text-3xl md:text-5xl font-bold font-cinzel text-metallic-white tracking-[0.15em] uppercase drop-shadow-[0_4px_16px_rgba(255,255,255,0.5)]">
            HAPPY INDEPENDENCE DAY
          </h3>
        </div>

        {/* ASHOKA CHAKRA HERO ELEMENT */}
        <AshokaChakraHero onPulse={handleChakraPulse} />

        {/* FLAGPOLE & HOISTING CEREMONY */}
        <FlagPoleCeremony onStartCeremony={handleStartCeremony} />
      </header>

      {/* FREEDOM FIGHTERS MEMORIAL CAROUSEL */}
      <FreedomFighters />

      {/* CINEMATIC INSPIRATIONAL QUOTES */}
      <QuoteSection />

      {/* 4K WISH CARD GENERATOR */}
      <WishCardGenerator />

      {/* NATIONAL TRIBUTE WALL */}
      <TributeWall />

      {/* GRAND CELEBRATION FINALE */}
      <GrandFinale />
    </div>
  );
}

export default App;
