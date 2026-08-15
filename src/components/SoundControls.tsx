import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

export const SoundControls: React.FC = () => {
  const [isMuted, setIsMuted] = useState(false);

  const handleToggle = () => {
    const muted = audioSynth.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      audioSynth.playClick();
    }
  };

  return (
    <button
      onClick={handleToggle}
      className="fixed bottom-6 right-6 z-50 p-3.5 rounded-full bg-slate-900/90 border border-amber-400/50 text-amber-300 backdrop-blur-md shadow-[0_0_25px_rgba(245,158,11,0.4)] hover:scale-110 hover:border-amber-400 transition-all cursor-pointer flex items-center justify-center group"
      title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
    >
      {isMuted ? (
        <VolumeX className="w-6 h-6 text-slate-400 group-hover:text-rose-400" />
      ) : (
        <Volume2 className="w-6 h-6 text-amber-400 group-hover:scale-110" />
      )}
    </button>
  );
};
