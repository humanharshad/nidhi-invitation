import React, { useEffect, useRef, useState } from 'react';
import { Music4, Volume2, VolumeX } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';

const SESSION_KEY = 'nk_wedding_music_pref';

export const MusicToggle: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true); // Default to ON
  const [audioMissing, setAudioMissing] = useState(false);
  const startedRef = useRef(false);

  // Aggressive pre-warming for zero-delay Android Chrome playback
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.preload = 'auto';
    audio.load(); // Start fetching immediately

    const onCanPlay = () => {
      // Once first chunk is ready, try to start immediately (works if permission exists)
      if (isPlaying && !startedRef.current) tryPlay();
    };

    const onError = () => setAudioMissing(true);

    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('error', onError);
    };
  }, []);

  // Sync mute preference from session
  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved === 'muted') setIsPlaying(false);
  }, []);

  const tryPlay = () => {
    const audio = audioRef.current;
    if (!audio || audioMissing || !isPlaying || startedRef.current) return;

    audio.play()
      .then(() => {
        startedRef.current = true;
        audio.volume = 0.7;
      })
      .catch(() => {
        /* browser blocked autoplay — will trigger on first interaction */
      });
  };

  // Catch-all interaction trigger: starts music on ANY first action (tap, scroll, etc)
  useEffect(() => {
    if (!isPlaying || audioMissing || startedRef.current) return;

    const start = () => {
      if (!startedRef.current) tryPlay();
    };

    const events = ['mousedown', 'touchstart', 'keydown', 'scroll'];
    events.forEach(e => window.addEventListener(e, start, { once: true, passive: true }));

    // Also try immediately
    tryPlay();

    return () => {
      events.forEach(e => window.removeEventListener(e, start));
    };
  }, [isPlaying, audioMissing]);

  const toggleMusic = () => {
    const next = !isPlaying;
    setIsPlaying(next);
    const audio = audioRef.current;
    if (!audio) return;

    if (next) {
      audio.play().then(() => {
        startedRef.current = true;
        sessionStorage.setItem(SESSION_KEY, 'playing');
      }).catch(() => setIsPlaying(false));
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
            Add <span className="text-gold">public/music/{WEDDING_CONFIG.music.src.split('/').pop()}</span>
          </p>
        )}
        <button
          type="button"
          onClick={toggleMusic}
          className="flex items-center gap-2 rounded-full bg-ivory/92 backdrop-blur-md border border-gold/40 px-3.5 py-2.5 text-charcoal shadow-soft hover:border-gold transition-colors focus:outline-none"
          title={isPlaying ? 'Mute' : 'Play'}
        >
          {isPlaying ? <Volume2 className="w-4 h-4 text-sage-deep" /> : <VolumeX className="w-4 h-4 text-charcoal-soft" />}
          <Music4 className="w-3.5 h-3.5 text-gold" />
          <span className="text-[11px] uppercase tracking-[0.18em] hidden sm:inline">{isPlaying ? 'On' : 'Muted'}</span>
        </button>
      </div>
    </>
  );
};
