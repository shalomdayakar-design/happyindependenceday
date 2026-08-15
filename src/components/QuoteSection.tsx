import React, { useState } from 'react';
import { Copy, Check, Sparkles, Heart } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

interface QuoteItem {
  quote: string;
  author: string;
}

const QUOTES: QuoteItem[] = [
  {
    quote: 'Swaraj is my birthright and I shall have it!',
    author: 'Lokmanya Bal Gangadhar Tilak',
  },
  {
    quote: 'At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom.',
    author: 'Jawaharlal Nehru',
  },
  {
    quote: 'Sarfaroshi ki tamanna ab hamaare dil mein hai, dekhna hai zor kitna baazu-e-qaatil mein hai.',
    author: 'Ram Prasad Bismil',
  },
  {
    quote: 'Freedom of mind is the real freedom. A person whose mind is not free though he may not be in chains is a slave.',
    author: 'Dr. B.R. Ambedkar',
  },
];

export const QuoteSection: React.FC = () => {
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentQuote = QUOTES[activeQuoteIndex];

  const handleCopy = () => {
    audioSynth.playClick();
    navigator.clipboard.writeText(`"${currentQuote.quote}" — ${currentQuote.author}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNextQuote = () => {
    audioSynth.playClick();
    setActiveQuoteIndex((prev) => (prev + 1) % QUOTES.length);
  };

  return (
    <section className="relative py-16 px-4 max-w-4xl mx-auto z-10 text-center">
      <div className="glass-card-metallic p-8 md:p-12 border border-amber-400/30 rounded-3xl relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
        {/* Glowing Background Radial */}
        <div className="absolute inset-0 bg-radial from-amber-500/10 via-transparent to-transparent pointer-events-none" />

        <Sparkles className="w-8 h-8 text-amber-400 mx-auto mb-4 animate-bounce" />

        <h3 className="text-sm font-cinzel tracking-[0.3em] text-amber-300 uppercase mb-4">
          CINEMATIC NATIONAL WISH
        </h3>

        <div className="min-h-[120px] flex flex-col justify-center items-center">
          <p className="text-xl md:text-3xl font-cinzel font-bold text-metallic-gold leading-relaxed drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            &ldquo;{currentQuote.quote}&rdquo;
          </p>
          <p className="mt-4 text-sm md:text-base font-outfit text-amber-200/90 font-semibold tracking-wider">
            — {currentQuote.author}
          </p>
        </div>

        {/* Interaction Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <button
            onClick={handleCopy}
            className="btn-metallic-gold px-6 py-2.5 rounded-full text-xs font-cinzel font-bold flex items-center gap-2 cursor-pointer shadow-lg"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-950" /> : <Copy className="w-4 h-4 text-amber-950" />}
            <span>{copied ? 'WISH COPIED!' : 'COPY WISH'}</span>
          </button>

          <button
            onClick={handleNextQuote}
            className="px-6 py-2.5 rounded-full text-xs font-cinzel font-bold border border-amber-400/40 text-amber-300 bg-slate-900/60 hover:bg-amber-500/20 transition-all cursor-pointer flex items-center gap-2"
          >
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
            <span>NEXT INSPIRATIONAL QUOTE</span>
          </button>
        </div>
      </div>
    </section>
  );
};
