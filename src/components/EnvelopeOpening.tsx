import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { BotanicalCorner, WaxSealMonogram } from './Botanicals';

interface EnvelopeOpeningProps {
  onOpenComplete: () => void;
}

export const EnvelopeOpening: React.FC<EnvelopeOpeningProps> = ({ onOpenComplete }) => {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      onOpenComplete();
    }, 1650);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ivory px-5 overflow-hidden"
    >
      {/* Ambient botanical framing */}
      <BotanicalCorner className="absolute -top-6 -left-6 w-40 h-40 sm:w-56 sm:h-56 opacity-75 rotate-180" />
      <BotanicalCorner className="absolute -bottom-6 -right-6 w-40 h-40 sm:w-56 sm:h-56 opacity-75" />

      {/* Skip control */}
      <button
        type="button"
        onClick={onOpenComplete}
        className="absolute top-6 right-6 z-[80] text-[11px] uppercase tracking-[0.22em] text-charcoal-soft hover:text-charcoal transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-gold rounded px-2 py-1"
      >
        Skip Opening
      </button>

      {/* Sacred invocation header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8 sm:mb-10"
      >
        <p className="font-gujarati-serif text-gold text-sm sm:text-base tracking-wider mb-1.5">
          {WEDDING_CONFIG.invocationGujarati}
        </p>
        <p className="text-[11px] uppercase tracking-[0.26em] text-charcoal-soft">
          {WEDDING_CONFIG.hostContact.familyName} Invites You
        </p>
      </motion.div>

      {/* Interactive Linen Envelope */}
      <motion.button
        type="button"
        onClick={handleOpen}
        aria-label="Open wedding invitation envelope"
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: opening ? 1 : 1.015 }}
        whileTap={{ scale: opening ? 1 : 0.985 }}
        className="group relative w-full max-w-[360px] sm:max-w-[440px] aspect-[1.42/1] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
      >
        {/* Layer 1 — solid back panel */}
        <div
          className="absolute inset-0 z-0 rounded-sm shadow-envelope border border-gold/30"
          style={{
            background: 'linear-gradient(155deg, #F8F3EA 0%, #EFE8DC 100%)',
          }}
        />

        {/* Layer 2 — stationery card, tucked INSIDE the envelope.
            Closed: fully hidden behind the pocket folds & flap.
            Open: rises up out of the envelope — its lower half stays tucked
            behind the front pocket so it reads as sliding out from inside */}
        <motion.div
          initial={false}
          animate={opening ? { y: '-90%' } : { y: '0%' }}
          transition={{ duration: 0.9, delay: opening ? 0.55 : 0, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 top-[6%] w-[94%] h-[88%] z-10 rounded-sm bg-[#FFFDF9] border border-gold/25 shadow-[0_-3px_10px_rgba(48,43,41,0.10)] flex flex-col items-center justify-center px-3 text-center"
          style={{ x: '-50%' }}
        >
          <p className="font-script-accent text-blush-deep text-2xl sm:text-3xl leading-none">
            {WEDDING_CONFIG.bride.firstName} &amp; {WEDDING_CONFIG.groom.firstName}
          </p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-charcoal-soft">
            {WEDDING_CONFIG.weddingDate.shortDisplay}
          </p>
        </motion.div>

        {/* Layer 3 — front pocket: left / right / bottom folds that keep the
            card hidden inside when the envelope is closed */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          <svg
            viewBox="0 0 400 282"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <path d="M0 0 L0 282 L200 154 Z" fill="#F2ECE1" fillOpacity="0.96" stroke="#C4A36A" strokeOpacity="0.22" />
            <path d="M400 0 L400 282 L200 154 Z" fill="#EDE5D7" fillOpacity="0.96" stroke="#C4A36A" strokeOpacity="0.22" />
            <path d="M0 282 L400 282 L200 127 Z" fill="#F5EFE5" stroke="#C4A36A" strokeOpacity="0.30" />
          </svg>
        </div>

        {/* Layer 4 — top flap, closed over the seal; hinges up and drops
            behind the envelope when opening */}
        <motion.div
          initial={false}
          animate={
            opening
              ? { rotateX: -172, opacity: 0.15 }
              : { rotateX: 0, opacity: 1 }
          }
          transition={{
            rotateX: { duration: 0.7, delay: 0.1, ease: [0.4, 0, 0.2, 1] },
            opacity: { duration: 0.4, delay: 0.45 },
          }}
          style={{ transformOrigin: 'top center', perspective: 900 }}
          className={`absolute inset-x-0 top-0 h-[54.6%] pointer-events-none ${opening ? '-z-10' : 'z-30'}`}
        >
          <svg
            viewBox="0 0 400 154"
            preserveAspectRatio="none"
            className="w-full h-full drop-shadow-sm"
            aria-hidden="true"
          >
            <path
              d="M0 0 H400 L200 154 Z"
              fill="#F7F1E7"
              stroke="#C4A36A"
              strokeOpacity="0.38"
              strokeWidth="1"
            />
          </svg>
        </motion.div>

        {/* Wax seal — centered on the flap tip; pops away when opening */}
        <AnimatePresence>
          {!opening && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0, transition: { duration: 0.3, delay: 0.15 } }}
              transition={{ duration: 0.35, delay: 0.3 }}
              className="absolute left-1/2 top-[54.6%] z-40"
              style={{ x: '-50%', y: '-50%' }}
            >
              <WaxSealMonogram
                initials="N·K"
                className="w-16 h-16 sm:w-[74px] sm:h-[74px] transition-transform duration-300 group-hover:scale-105"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Prompt under envelope */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.7 }}
        className="text-center mt-8 sm:mt-10"
      >
        <p className="font-editorial text-xl sm:text-2xl text-charcoal tracking-wide">
          {WEDDING_CONFIG.bride.firstName} <span className="text-gold italic">&amp;</span>{' '}
          {WEDDING_CONFIG.groom.firstName}
        </p>
        <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-charcoal-soft">
          {opening ? 'Opening your invitation…' : 'Tap the wax seal to open'}
        </p>
      </motion.div>
    </motion.div>
  );
};
