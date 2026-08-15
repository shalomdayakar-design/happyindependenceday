import React, { useState, useEffect } from 'react';
import { Heart, Send, MessageSquareHeart, Flag } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

interface TributeItem {
  id: string;
  name: string;
  message: string;
  likes: number;
  timeAgo: string;
  userLiked?: boolean;
}

const INITIAL_TRIBUTES: TributeItem[] = [
  {
    id: '1',
    name: 'Rohan Sharma',
    message: 'Proud to be Indian! Jai Hind! May our flag fly higher than ever! 🇮🇳',
    likes: 42,
    timeAgo: 'Just now',
  },
  {
    id: '2',
    name: 'Ananya Patel',
    message: 'Salute to all our brave soldiers guarding our borders day and night. Vande Mataram! 🎆',
    likes: 89,
    timeAgo: '5m ago',
  },
  {
    id: '3',
    name: 'Vikramaditya',
    message: 'India at 80: From space exploration to global innovation. Jai Hind! 🚀🇮🇳',
    likes: 124,
    timeAgo: '12m ago',
  },
];

export const TributeWall: React.FC = () => {
  const [tributes, setTributes] = useState<TributeItem[]>(() => {
    const saved = localStorage.getItem('indy_tributes_80th');
    return saved ? JSON.parse(saved) : INITIAL_TRIBUTES;
  });

  const [inputName, setInputName] = useState('');
  const [inputMessage, setInputMessage] = useState('');

  useEffect(() => {
    localStorage.setItem('indy_tributes_80th', JSON.stringify(tributes));
  }, [tributes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    audioSynth.playChime();
    audioSynth.playClick();

    const newTribute: TributeItem = {
      id: Date.now().toString(),
      name: inputName.trim() || 'Anonymous Patriot',
      message: inputMessage.trim(),
      likes: 1,
      timeAgo: 'Just now',
      userLiked: true,
    };

    setTributes([newTribute, ...tributes]);
    setInputName('');
    setInputMessage('');
  };

  const handleLike = (id: string) => {
    audioSynth.playClick();
    setTributes((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const isLiked = item.userLiked;
          return {
            ...item,
            likes: isLiked ? item.likes - 1 : item.likes + 1,
            userLiked: !isLiked,
          };
        }
        return item;
      })
    );
  };

  return (
    <section className="relative py-12 md:py-20 px-3 md:px-4 max-w-6xl mx-auto z-10">
      <div className="text-center mb-8 md:mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-400/40 bg-amber-500/10 mb-3">
          <MessageSquareHeart className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-[10px] sm:text-xs font-cinzel tracking-widest text-amber-300 uppercase">
            VOICES OF THE NATION
          </span>
        </div>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-cinzel text-metallic-gold tracking-wider">
          NATIONAL TRIBUTE WALL
        </h2>
        <p className="mt-1 text-slate-300 text-xs sm:text-sm md:text-base font-outfit px-2">
          Leave your patriotic pledge and honor the spirit of 1.4 Billion Indians.
        </p>
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="glass-card-metallic p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-amber-400/30 max-w-2xl mx-auto mb-8 sm:mb-12"
      >
        <div className="mb-3">
          <input
            type="text"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            placeholder="Your Name (Optional)"
            className="w-full px-3 py-2.5 rounded-xl bg-slate-900/90 border border-amber-400/30 text-amber-100 font-outfit text-xs sm:text-sm focus:outline-none focus:border-amber-400"
          />
        </div>

        <div className="mb-3">
          <textarea
            rows={2}
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Write your message... e.g. Proud to be Indian! Jai Hind! 🇮🇳"
            className="w-full px-3 py-2.5 rounded-xl bg-slate-900/90 border border-amber-400/30 text-amber-100 font-outfit text-xs sm:text-sm focus:outline-none focus:border-amber-400 resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={!inputMessage.trim()}
          className="btn-metallic-gold py-2.5 px-6 rounded-xl text-xs font-cinzel font-bold flex items-center justify-center gap-2 cursor-pointer w-full disabled:opacity-50"
        >
          <Send className="w-4 h-4 text-amber-950" />
          <span>POST NATIONAL TRIBUTE 🇮🇳</span>
        </button>
      </form>

      {/* Floating Glass/Metal Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        {tributes.map((item) => (
          <div
            key={item.id}
            className="glass-card-metallic p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-amber-400/20 text-left flex flex-col justify-between hover:border-amber-400/50 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs sm:text-sm font-bold font-cinzel text-metallic-gold">
                  {item.name}
                </span>
                <span className="text-[9px] sm:text-[10px] font-outfit text-slate-400">
                  {item.timeAgo}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-outfit text-slate-200 leading-relaxed mb-3">
                {item.message}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-amber-500/20 pt-2.5">
              <span className="text-[9px] sm:text-[10px] font-cinzel text-slate-400 flex items-center gap-1">
                <Flag className="w-3 h-3 text-amber-400" /> INDIA 🇮🇳
              </span>

              <button
                onClick={() => handleLike(item.id)}
                className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold transition-all cursor-pointer ${
                  item.userLiked
                    ? 'bg-rose-500/20 border border-rose-500 text-rose-300'
                    : 'bg-slate-900/60 border border-slate-700 text-slate-400 hover:text-rose-400'
                }`}
              >
                <Heart className={`w-3 h-3 ${item.userLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>{item.likes}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
