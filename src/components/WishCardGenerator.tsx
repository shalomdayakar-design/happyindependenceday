import React, { useState, useRef } from 'react';
import { Download, Share2, Copy, Check, Crown, Award, Sparkles } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

type CardTheme = 'saffron_royalty' | 'ashoka_gold' | 'tricolor_glass';

export const WishCardGenerator: React.FC = () => {
  const [userName, setUserName] = useState('Shalom Dayakar');
  const [customMsg, setCustomMsg] = useState(
    'Wishing everyone a proud, prosperous, and glorious 80th Independence Day! May our tricolor fly high forever! Jai Hind! 🇮🇳'
  );
  const [theme, setTheme] = useState<CardTheme>('saffron_royalty');
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleCopyWish = () => {
    audioSynth.playClick();
    navigator.clipboard.writeText(`${customMsg}\n\n— Greetings from ${userName} | Happy 80th Independence Day! 🇮🇳`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    audioSynth.playClick();
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Happy 80th Indian Independence Day!',
          text: `${customMsg}\n\n— Greetings from ${userName} 🇮🇳`,
          url: window.location.href,
        });
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      } catch (err) {
        console.log('Share canceled', err);
      }
    } else {
      handleCopyWish();
    }
  };

  const handleDownload4KCard = () => {
    audioSynth.playChime();
    audioSynth.playClick();

    const canvas = document.createElement('canvas');
    canvas.width = 1920;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bgGrad = ctx.createRadialGradient(960, 540, 100, 960, 540, 1200);
    bgGrad.addColorStop(0, '#0f172a');
    bgGrad.addColorStop(0.5, '#04091a');
    bgGrad.addColorStop(1, '#02040a');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1920, 1080);

    ctx.lineWidth = 16;
    if (theme === 'saffron_royalty') {
      ctx.strokeStyle = '#FF9933';
      ctx.strokeRect(40, 40, 1840, 1000);
      ctx.strokeStyle = '#FFD700';
      ctx.lineWidth = 6;
      ctx.strokeRect(60, 60, 1800, 960);
    } else if (theme === 'ashoka_gold') {
      ctx.strokeStyle = '#FFD700';
      ctx.strokeRect(40, 40, 1840, 1000);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 6;
      ctx.strokeRect(60, 60, 1800, 960);
    } else {
      ctx.strokeStyle = '#22C55E';
      ctx.strokeRect(40, 40, 1840, 1000);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 6;
      ctx.strokeRect(60, 60, 1800, 960);
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 54px Cinzel, serif';
    ctx.fillText('80TH INDIAN INDEPENDENCE DAY 🇮🇳', 960, 180);

    ctx.fillStyle = '#FF9933';
    ctx.font = 'bold 36px Cinzel, serif';
    ctx.fillText('OFFICIAL CINEMATIC CELEBRATION GREETING', 960, 250);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '32px Outfit, sans-serif';

    const words = customMsg.split(' ');
    let line = '';
    let y = 440;
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > 1400 && n > 0) {
        ctx.fillText(line, 960, y);
        line = words[n] + ' ';
        y += 50;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, 960, y);

    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 48px Cinzel, serif';
    ctx.fillText(`— WITH BEST WISHES FROM ${userName.toUpperCase()} —`, 960, y + 140);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '24px Cinzel, serif';
    ctx.fillText('SATYAMEVA JAYATE | JAI HIND | VANDE MATARAM', 960, 1000);

    const link = document.createElement('a');
    link.download = `${userName.replace(/\s+/g, '_')}_Independence_Day_Wish_4K.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <section className="relative py-12 md:py-20 px-3 md:px-4 max-w-5xl mx-auto z-10">
      <div className="text-center mb-8 md:mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-400/40 bg-amber-500/10 mb-3">
          <Crown className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-[10px] sm:text-xs font-cinzel tracking-widest text-amber-300 uppercase">
            PERSONALIZED GREETING CREATOR
          </span>
        </div>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-cinzel text-metallic-gold tracking-wider">
          4K DIGITAL WISH CARD GENERATOR
        </h2>
        <p className="mt-1 text-slate-300 text-xs sm:text-sm md:text-base font-outfit px-2">
          Design your custom luxury invitation card and share the patriotic spirit with loved ones worldwide.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 items-start">
        {/* Left Options Column */}
        <div className="lg:col-span-5 glass-card-metallic p-5 md:p-8 rounded-2xl sm:rounded-3xl border border-amber-400/30">
          <h3 className="text-base sm:text-lg font-cinzel font-bold text-metallic-gold mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" /> CARD CUSTOMIZATION
          </h3>

          {/* Name Input */}
          <div className="mb-4 text-left">
            <label className="block text-[10px] sm:text-xs font-cinzel tracking-wider text-amber-300 uppercase mb-1.5">
              Your Name
            </label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-3 py-2.5 rounded-xl bg-slate-900/90 border border-amber-400/30 text-amber-100 font-outfit text-xs sm:text-sm focus:outline-none focus:border-amber-400 transition-all"
            />
          </div>

          {/* Message Input */}
          <div className="mb-4 text-left">
            <label className="block text-[10px] sm:text-xs font-cinzel tracking-wider text-amber-300 uppercase mb-1.5">
              Your Message
            </label>
            <textarea
              rows={3}
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              placeholder="Write your patriotic wish..."
              className="w-full px-3 py-2.5 rounded-xl bg-slate-900/90 border border-amber-400/30 text-amber-100 font-outfit focus:outline-none focus:border-amber-400 text-xs sm:text-sm resize-none"
            />
          </div>

          {/* Theme Selector */}
          <div className="mb-5 text-left">
            <label className="block text-[10px] sm:text-xs font-cinzel tracking-wider text-amber-300 uppercase mb-2">
              Select Frame Style
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setTheme('saffron_royalty')}
                className={`p-2.5 rounded-xl border text-[10px] sm:text-xs font-cinzel font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  theme === 'saffron_royalty'
                    ? 'border-amber-400 bg-amber-500/20 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.4)]'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                }`}
              >
                <Crown className="w-4 h-4 text-amber-400" />
                <span>ROYALTY</span>
              </button>

              <button
                onClick={() => setTheme('ashoka_gold')}
                className={`p-2.5 rounded-xl border text-[10px] sm:text-xs font-cinzel font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  theme === 'ashoka_gold'
                    ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.4)]'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                }`}
              >
                <Award className="w-4 h-4 text-cyan-400" />
                <span>ASHOKA</span>
              </button>

              <button
                onClick={() => setTheme('tricolor_glass')}
                className={`p-2.5 rounded-xl border text-[10px] sm:text-xs font-cinzel font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  theme === 'tricolor_glass'
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300 shadow-[0_0_12px_rgba(34,197,94,0.4)]'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                }`}
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>TRICOLOR</span>
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2.5">
            <button
              onClick={handleDownload4KCard}
              className="btn-metallic-gold py-3 px-4 rounded-xl text-xs font-cinzel font-bold flex items-center justify-center gap-2 cursor-pointer shadow-lg w-full"
            >
              <Download className="w-4 h-4 text-amber-950" />
              <span>DOWNLOAD 4K CARD</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleCopyWish}
                className="py-2.5 px-3 rounded-xl border border-amber-400/40 text-amber-300 bg-slate-900/80 hover:bg-amber-500/20 transition-all font-cinzel text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
                <span>{copied ? 'COPIED!' : 'COPY'}</span>
              </button>

              <button
                onClick={handleShare}
                className="py-2.5 px-3 rounded-xl border border-cyan-400/40 text-cyan-300 bg-slate-900/80 hover:bg-cyan-500/20 transition-all font-cinzel text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {shared ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5 text-cyan-400" />}
                <span>{shared ? 'SHARED!' : 'SHARE'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Live Card Preview Column */}
        <div className="lg:col-span-7 flex flex-col items-center w-full">
          <div
            ref={cardRef}
            className={`relative w-full p-6 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl text-center shadow-[0_20px_50px_rgba(0,0,0,0.9)] transition-all duration-500 overflow-hidden ${
              theme === 'saffron_royalty'
                ? 'bg-gradient-to-b from-slate-950 via-slate-900 to-amber-950/60 border-2 sm:border-4 border-amber-400/80'
                : theme === 'ashoka_gold'
                ? 'bg-gradient-to-b from-slate-950 via-slate-900 to-cyan-950/60 border-2 sm:border-4 border-cyan-400/80'
                : 'bg-gradient-to-b from-slate-950 via-slate-900 to-emerald-950/60 border-2 sm:border-4 border-emerald-400/80'
            }`}
          >
            <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-amber-400" />
            <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-amber-400" />
            <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-amber-400" />
            <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-amber-400" />

            <span className="text-2xl sm:text-3xl mb-2 block">🇮🇳</span>

            <h4 className="text-[10px] sm:text-xs font-cinzel tracking-[0.25em] text-amber-300 uppercase mb-1">
              80TH INDEPENDENCE DAY CELEBRATION
            </h4>

            <h3 className="text-xl sm:text-3xl md:text-4xl font-extrabold font-cinzel text-metallic-gold tracking-wider mb-4">
              INDIA 🇮🇳
            </h3>

            <p className="text-xs sm:text-base md:text-xl font-outfit text-slate-200 leading-relaxed italic max-w-xl mx-auto mb-6 px-2">
              &ldquo;{customMsg}&rdquo;
            </p>

            <div className="border-t border-amber-500/30 pt-4">
              <span className="text-[10px] sm:text-xs font-cinzel tracking-widest text-slate-400 uppercase">
                Warmest Regards From
              </span>
              <p className="text-lg sm:text-xl md:text-2xl font-bold font-cinzel text-metallic-saffron mt-0.5">
                {userName || 'Your Name'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
