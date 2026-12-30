import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';

const SESSION_KEY = 'nk_wedding_music_pref';

export const MusicToggle: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasSource] = useState(Boolean(WEDDING_CONFIG.music.src));

  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved === 'muted') {
      setIsPlaying(false);
    }
  }, []);

  const toggleMusic = async () => {
    if (!hasSource || !audioRef.current) {
      return;
    }
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      sessionStorage.setItem(SESSION_KEY, 'muted');
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        sessionStorage.setItem(SESSION_KEY, 'playing');
      } catch {
        setIsPlaying(false);
      }
    }
  };

  if (!hasSource) return null;

  return (
    <>
      <audio ref={audioRef} src={WEDDING_CONFIG.music.src} loop preload="none" />
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
        title={isPlaying ? 'Mute melody' : 'Play melody'}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-ivory/92 backdrop-blur-md border border-gold/40 px-3.5 py-2.5 text-charcoal shadow-soft hover:border-gold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        {isPlaying ? (
          <Volume2 className="w-4 h-4 text-sage-deep" />
        ) : (
          <VolumeX className="w-4 h-4 text-charcoal-soft" />
        )}
        <span className="text-[11px] uppercase tracking-[0.18em] hidden sm:inline">
          {isPlaying ? 'Sound On' : 'Sound Off'}
        </span>
      </button>
    </>
  );
};
