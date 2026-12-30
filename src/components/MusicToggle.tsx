import React, { useEffect, useRef, useState } from 'react';
import { Music4, Volume2, VolumeX } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';

const SESSION_KEY = 'nk_wedding_music_pref';

export const MusicToggle: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true); // ON by default
  const [audioReady, setAudioReady] = useState(false);
  const [audioMissing, setAudioMissing] = useState(false);
  const startedRef = useRef(false);

  // Detect whether the MP3 file actually exists / can load
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onCanPlay = () => setAudioReady(true);
    const onError = () => setAudioMissing(true);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('error', onError);
    audio.load();
    return () => {
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('error', onError);
    };
  }, []);

  // Remember the guest's mute choice for this visit
  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved === 'muted') setIsPlaying(false);
  }, []);

  const tryPlay = () => {
    const audio = audioRef.current;
    if (!audio || audioMissing || !isPlaying) return;
    audio
      .play()
      .then(() => {
        startedRef.current = true;
        audio.volume = 0.7;
      })
      .catch(() => {
        /* blocked until a user gesture — retried on interaction */
      });
  };

  // Autoplay by default: browsers only allow audio to start after a user
  // gesture, so we start it on the first tap/scroll/keypress (feels instant).
  useEffect(() => {
    const start = () => {
      if (!startedRef.current) tryPlay();
    };
    const onFirst = () => {
      start();
      window.removeEventListener('pointerdown', onFirst);
      window.removeEventListener('keydown', onFirst);
      window.removeEventListener('touchstart', onFirst);
      window.removeEventListener('scroll', onFirst, true);
    };
    window.addEventListener('pointerdown', onFirst, { once: true });
    window.addEventListener('keydown', onFirst, { once: true });
    window.addEventListener('touchstart', onFirst, { once: true, passive: true });
    window.addEventListener('scroll', onFirst, { once: true, passive: true });
    // Also try immediately (works when opened fresh with sound permission)
    start();
    return () => {
      window.removeEventListener('pointerdown', onFirst);
      window.removeEventListener('keydown', onFirst);
      window.removeEventListener('touchstart', onFirst);
      window.removeEventListener('scroll', onFirst);
    };
  }, [isPlaying, audioMissing]);

  const toggleMusic = () => {
    const next = !isPlaying;
    setIsPlaying(next);
    const audio = audioRef.current;
    if (!audio) return;
    if (next) {
      audio.volume = 0.7;
      audio.play().catch(() => setIsPlaying(false));
      sessionStorage.setItem(SESSION_KEY, 'playing');
    } else {
      audio.pause();
      sessionStorage.setItem(SESSION_KEY, 'muted');
    }
  };

  if (!WEDDING_CONFIG.music.src) return null;

  return (
    <>
      <audio ref={audioRef} src={WEDDING_CONFIG.music.src} loop preload="auto" />
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
        {audioMissing && !isPlaying && (
          <p className="rounded-sm bg-ivory/95 border border-gold/40 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-charcoal-soft shadow-soft">
            Add <span className="text-gold">public/music/{WEDDING_CONFIG.music.src.replace('/music/', '').replace('/photos/', '')}</span>
          </p>
        )}
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
          title={
            isPlaying
              ? `Mute — ${WEDDING_CONFIG.music.label}`
              : `Play — ${WEDDING_CONFIG.music.label}`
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
            {isPlaying ? 'On' : 'Muted'}
          </span>
        </button>
      </div>
    </>
  );
};
