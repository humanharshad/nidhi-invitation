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
    }, 1050);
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

      {/* Top Skip control */}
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
        {/* Stationery card — hidden behind the body when closed;
            when open it rises to the front (z-20 above body z-10) */}
        <motion.div
          initial={false}
          animate={
            opening
              ? { y: '-20%', opacity: 1 }
              : { y: '0%', opacity: 0 }
          }
          transition={{
            y: { duration: 0.8, delay: opening ? 0.18 : 0, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.5, delay: opening ? 0.3 : 0 },
          }}
          className={`absolute inset-x-[4%] top-[5%] bottom-[5%] rounded-sm bg-[#FFFDF9] border border-gold/25 flex flex-col items-center justify-center px-4 text-center shadow-sm ${opening ? 'z-20' : 'z-0'}`}
        >
          <p className="font-script-accent text-blush-deep text-2xl sm:text-3xl leading-none mb-1">
            {WEDDING_CONFIG.bride.firstName} &amp; {WEDDING_CONFIG.groom.firstName}
          </p>
          <p className="text-[10px] uppercase tracking-[0.24em] text-charcoal-soft">
            {WEDDING_CONFIG.weddingDate.shortDisplay}
          </p>
        </motion.div>

        {/* Envelope back & pocket — opaque body with left / right / bottom folds.
            The fold apex sits at 54.6% of the height, exactly where the flap tip
            and the wax seal are centered */}
        <div
          className="absolute inset-0 z-10 rounded-sm shadow-envelope border border-gold/30"
          style={{
            background: 'linear-gradient(155deg, #F8F3EA 0%, #EFE8DC 100%)',
          }}
        >
          <svg
            viewBox="0 0 400 282"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <path d="M0 0 L200 154 L0 282 Z" fill="#F2ECE1" fillOpacity="0.96" stroke="#C4A36A" strokeOpacity="0.22" />
            <path d="M400 0 L200 154 L400 282 Z" fill="#EDE5D7" fillOpacity="0.96" stroke="#C4A36A" strokeOpacity="0.22" />
            <path d="M0 282 L200 138 L400 282 Z" fill="#F5EFE5" stroke="#C4A36A" strokeOpacity="0.28" />
          </svg>
        </div>

        {/* Top flap — hinges up and fades back when open; its tip meets the
            fold apex at 54.6% so the envelope reads as one clean shape */}
        <motion.div
          initial={false}
          animate={
            opening
              ? { rotateX: -172, opacity: 0.5 }
              : { rotateX: 0, opacity: 1 }
          }
          transition={{
            rotateX: { duration: 0.72, ease: [0.4, 0, 0.2, 1] },
            opacity: { duration: 0.45, delay: 0.25 },
          }}
          style={{ transformOrigin: 'top center', perspective: 1000 }}
          className={`absolute inset-x-0 top-0 h-[54.6%] pointer-events-none ${opening ? '-z-10' : 'z-20'}`}
        >
          <svg
            viewBox="0 0 400 156"
            preserveAspectRatio="none"
            className="w-full h-full drop-shadow-sm"
            aria-hidden="true"
          >
            <path
              d="M0 0 H400 L200 156 Z"
              fill="#F7F1E7"
              stroke="#C4A36A"
              strokeOpacity="0.38"
              strokeWidth="1"
            />
          </svg>
        </motion.div>

        {/* Wax seal — centered exactly on the flap tip (54.6%) */}
        <AnimatePresence>
          {!opening && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0, x: '-50%', y: '-50%' }}
              animate={{ scale: 1, opacity: 1, x: '-50%', y: '-50%' }}
              exit={{ scale: 0.65, opacity: 0, x: '-50%', y: '-70%' }}
              transition={{ duration: 0.35 }}
              className="absolute left-1/2 top-[54.6%] z-30"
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
