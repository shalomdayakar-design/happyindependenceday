import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Medal } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

interface FreedomFighter {
  id: string;
  name: string;
  title: string;
  period: string;
  quote: string;
  image: string;
  badge: string;
}

const FIGHTERS: FreedomFighter[] = [
  {
    id: 'gandhi',
    name: 'Mahatma Gandhi',
    title: 'Father of the Nation',
    period: '1869 – 1948',
    quote: 'Be the change that you wish to see in the world. Freedom is not worth having if it does not include the freedom to make mistakes.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80',
    badge: 'AHIMSA & SATYAGRAHA',
  },
  {
    id: 'bose',
    name: 'Netaji Subhas Chandra Bose',
    title: 'Leader of Azad Hind Fauj',
    period: '1897 – 1945',
    quote: 'Give me blood and I will give you freedom! One individual may die for an idea, but that idea will, after his death, incarnate itself in a thousand lives.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80',
    badge: 'AZAD HIND FAUJ',
  },
  {
    id: 'singh',
    name: 'Shaheed Bhagat Singh',
    title: 'Revolutionary Freedom Hero',
    period: '1907 – 1931',
    quote: 'They may kill me, but they cannot kill my ideas. They can crush my body, but they will not be able to crush my spirit.',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
    badge: 'INQUILAB ZINDABAD',
  },
  {
    id: 'kalam',
    name: 'Dr. A.P.J. Abdul Kalam',
    title: 'Missile Man & 11th President',
    period: '1931 – 2015',
    quote: 'Dream is not that which you see while sleeping, it is something that does not let you sleep. You have to dream before your dreams can come true.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    badge: 'VISION 2020 & SCIENCE',
  },
  {
    id: 'tagore',
    name: 'Rabindranath Tagore',
    title: 'Nobel Laureate & National Anthem Composer',
    period: '1861 – 1941',
    quote: 'Where the mind is without fear and the head is held high; Where knowledge is free; Into that heaven of freedom, my Father, let my country awake.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
    badge: 'JANA GANA MANA',
  },
];

export const FreedomFighters: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    audioSynth.playClick();
    setActiveIndex((prev) => (prev === 0 ? FIGHTERS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    audioSynth.playClick();
    setActiveIndex((prev) => (prev === FIGHTERS.length - 1 ? 0 : prev + 1));
  };

  const activeFighter = FIGHTERS[activeIndex];

  return (
    <section className="relative py-12 md:py-20 px-3 md:px-4 max-w-7xl mx-auto z-10 overflow-hidden">
      {/* Section Header */}
      <div className="text-center mb-8 md:mb-14">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-400/40 bg-amber-500/10 mb-3">
          <Medal className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-[10px] sm:text-xs font-cinzel tracking-widest text-amber-300 uppercase">
            ARCHITECTS OF OUR FREEDOM
          </span>
        </div>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-cinzel text-metallic-gold tracking-wider">
          FREEDOM FIGHTERS MEMORIAL
        </h2>
        <p className="mt-2 text-slate-300 text-xs sm:text-sm md:text-base font-outfit max-w-2xl mx-auto px-2">
          Honoring the legendary visionaries who sacrificed everything for India&apos;s sovereignty.
        </p>
      </div>

      {/* 3D Plaque Memorial Carousel */}
      <div className="relative flex flex-col lg:flex-row items-center justify-center gap-6 md:gap-10">
        {/* Navigation Buttons */}
        <button
          onClick={handlePrev}
          className="absolute left-1 lg:-left-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 rounded-full bg-slate-900/80 border border-amber-400/50 text-amber-300 hover:scale-110 hover:border-amber-400 transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)] cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-1 lg:-right-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 rounded-full bg-slate-900/80 border border-amber-400/50 text-amber-300 hover:scale-110 hover:border-amber-400 transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)] cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Museum Metallic Plaque Container */}
        <div className="relative w-full max-w-4xl glass-card-metallic p-4 sm:p-6 md:p-10 border-2 border-amber-500/40 rounded-2xl sm:rounded-3xl flex flex-col md:flex-row items-center gap-6 md:gap-8 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          {/* Portrait Plaque Frame */}
          <div className="relative w-44 h-56 sm:w-56 sm:h-72 md:w-64 md:h-80 shrink-0 rounded-xl sm:rounded-2xl p-1.5 bg-gradient-to-b from-amber-300 via-amber-600 to-amber-900 shadow-[0_12px_28px_rgba(0,0,0,0.9)] border border-amber-200 overflow-hidden group">
            <div className="relative w-full h-full rounded-lg sm:rounded-xl overflow-hidden bg-slate-950">
              <img
                src={activeFighter.image}
                alt={activeFighter.name}
                className="w-full h-full object-cover filter contrast-110 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              
              <span className="absolute bottom-2 left-2 right-2 text-center px-1.5 py-0.5 bg-amber-500/80 backdrop-blur-md rounded text-[9px] sm:text-[10px] font-cinzel tracking-widest text-slate-950 font-bold uppercase border border-amber-200">
                {activeFighter.badge}
              </span>
            </div>
          </div>

          {/* Fighter Info & Quote */}
          <div className="flex-1 flex flex-col justify-center text-left">
            <span className="text-[10px] sm:text-xs font-cinzel tracking-widest text-amber-400/90 font-semibold uppercase">
              {activeFighter.period}
            </span>
            <h3 className="text-xl sm:text-3xl md:text-4xl font-extrabold font-cinzel text-metallic-gold tracking-wide mt-0.5">
              {activeFighter.name}
            </h3>
            <p className="text-xs sm:text-sm font-cinzel text-cyan-300 font-semibold tracking-wider mt-0.5">
              {activeFighter.title}
            </p>

            <div className="relative mt-4 p-3 sm:p-4 rounded-xl bg-slate-900/60 border border-amber-400/20">
              <Quote className="w-6 h-6 sm:w-8 sm:h-8 text-amber-400/40 absolute -top-2.5 -left-1.5 rotate-180" />
              <p className="relative z-10 italic text-slate-200 font-outfit text-sm sm:text-base md:text-lg leading-relaxed pl-3">
                &ldquo;{activeFighter.quote}&rdquo;
              </p>
            </div>

            {/* Fighter Dots Indicator */}
            <div className="flex items-center gap-2 mt-4 sm:mt-6">
              {FIGHTERS.map((f, idx) => (
                <button
                  key={f.id}
                  onClick={() => {
                    audioSynth.playClick();
                    setActiveIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-6 sm:w-8 bg-gradient-to-r from-amber-300 to-amber-500 shadow-[0_0_8px_#f59e0b]'
                      : 'w-2 bg-slate-700 hover:bg-slate-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
