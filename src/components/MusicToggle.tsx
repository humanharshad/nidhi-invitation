import React, { useEffect, useRef, useState } from 'react';
import { Music4, Volume2, VolumeX } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';

const SESSION_KEY = 'nk_wedding_music_pref';

export const MusicToggle: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const hasSource = Boolean(WEDDING_CONFIG.music.src);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onCanPlay = () => setAudioReady(true);
    const onError = () => setAudioReady(false);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('error', onError);
    audio.load();
    return () => {
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('error', onError);
    };
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved === 'muted') {
      setIsPlaying(false);
    }
  }, []);

  const toggleMusic = async () => {
    if (!hasSource || !audioRef.current) return;
    if (!audioReady) {
      setShowHint((h) => !h);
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
      <audio ref={audioRef} src={WEDDING_CONFIG.music.src} loop preload="auto" />
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
        {showHint && (
          <p className="rounded-sm bg-ivory/95 border border-gold/40 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-charcoal-soft shadow-soft">
            Add <span className="text-gold">public/music/jashn-e-bahara-lofi.mp3</span> to enable
          </p>
        )}
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
          title={
            isPlaying
              ? 'Mute — Jashn-e-Bahara (Instrumental)'
              : 'Play — Jashn-e-Bahara (Instrumental)'
          }
          className="flex items-center gap-2 rounded-full bg-ivory/92 backdrop-blur-md border border-gold/40 px-3.5 py-2.5 text-charcoal shadow-soft hover:border-gold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          {isPlaying ? (
            <Volume2 className="w-4 h-4 text-sage-deep" />
          ) : (
            <VolumeX className="w-4 h-4 text-charcoal-soft" />
          )}
          <Music4 className="w-3.5 h-3.5 text-gold" />
          <span className="text-[11px] uppercase tracking-[0.18em] hidden sm:inline">
            {isPlaying ? 'Unmuted' : 'Muted'}
          </span>
        </button>
      </div>
    </>
  );
};
