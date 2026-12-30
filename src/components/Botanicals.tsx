import React from 'react';

/**
 * Delicate hand-drawn botanical sprigs & floral dividers
 * tailored specifically for "The Bride's Garden" ivory aesthetic.
 */
export const FloralDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 240 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-48 h-7 mx-auto text-gold ${className}`}
    aria-hidden="true"
  >
    <path d="M12 16H94" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.65" />
    <path d="M146 16H228" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.65" />
    {/* Center delicate lotus-inspired blossom */}
    <path
      d="M120 7C123 11 124 14 120 20C116 14 117 11 120 7Z"
      stroke="#DCA9A8"
      strokeWidth="1"
      fill="#DCA9A8"
      fillOpacity="0.22"
    />
    <path
      d="M120 20C114 19 109 15 107 11C112 11 116 14 120 20Z"
      stroke="#9BA88D"
      strokeWidth="0.9"
      fill="#9BA88D"
      fillOpacity="0.22"
    />
    <path
      d="M120 20C126 19 131 15 133 11C128 11 124 14 120 20Z"
      stroke="#9BA88D"
      strokeWidth="0.9"
      fill="#9BA88D"
      fillOpacity="0.22"
    />
    <circle cx="120" cy="24" r="1.4" fill="currentColor" />
    <circle cx="98" cy="16" r="1.3" fill="currentColor" fillOpacity="0.7" />
    <circle cx="142" cy="16" r="1.3" fill="currentColor" fillOpacity="0.7" />
  </svg>
);

export const BotanicalCorner: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    {/* Main curving stem */}
    <path
      d="M16 164C34 116 68 72 138 30"
      stroke="#9BA88D"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeOpacity="0.65"
    />
    <path
      d="M48 116C74 106 98 104 126 112"
      stroke="#9BA88D"
      strokeWidth="0.9"
      strokeLinecap="round"
      strokeOpacity="0.55"
    />
    <path
      d="M78 78C76 52 84 32 98 18"
      stroke="#9BA88D"
      strokeWidth="0.9"
      strokeLinecap="round"
      strokeOpacity="0.55"
    />
    {/* Soft sage leaves */}
    <path
      d="M36 130C20 120 14 104 20 90C34 98 42 114 36 130Z"
      fill="#9BA88D"
      fillOpacity="0.22"
      stroke="#9BA88D"
      strokeWidth="0.8"
    />
    <path
      d="M64 98C56 80 62 62 76 54C82 70 76 86 64 98Z"
      fill="#9BA88D"
      fillOpacity="0.2"
      stroke="#9BA88D"
      strokeWidth="0.8"
    />
    <path
      d="M94 108C108 98 124 98 138 108C124 118 108 118 94 108Z"
      fill="#9BA88D"
      fillOpacity="0.18"
      stroke="#9BA88D"
      strokeWidth="0.8"
    />
    {/* Delicate blush petals */}
    <circle cx="138" cy="30" r="10" fill="#DCA9A8" fillOpacity="0.28" stroke="#DCA9A8" strokeWidth="0.9" />
    <circle cx="138" cy="30" r="3" fill="#C4A36A" fillOpacity="0.7" />
    <circle cx="98" cy="18" r="7" fill="#DCA9A8" fillOpacity="0.24" stroke="#DCA9A8" strokeWidth="0.8" />
    <circle cx="98" cy="18" r="2.2" fill="#C4A36A" fillOpacity="0.65" />
    <circle cx="126" cy="112" r="6" fill="#DCA9A8" fillOpacity="0.22" stroke="#DCA9A8" strokeWidth="0.8" />
    <circle cx="126" cy="112" r="1.8" fill="#C4A36A" fillOpacity="0.6" />
  </svg>
);

export const WaxSealMonogram: React.FC<{ initials?: string; className?: string }> = ({
  initials = 'N·K',
  className = '',
}) => (
  <div
    className={`relative flex items-center justify-center rounded-full shadow-lg select-none ${className}`}
    style={{
      background: 'radial-gradient(circle at 32% 30%, #E7BFBE 0%, #C98E8D 52%, #A66E6D 100%)',
      boxShadow:
        'inset 0 2px 6px rgba(255,255,255,0.45), inset 0 -3px 8px rgba(84,42,41,0.35), 0 10px 24px -6px rgba(48,43,41,0.32)',
    }}
  >
    <div className="absolute inset-1.5 rounded-full border border-ivory/45" />
    <div className="absolute inset-2.5 rounded-full border border-dashed border-ivory/35" />
    <span className="font-editorial text-ivory text-lg tracking-[0.14em] font-medium pl-0.5">
      {initials}
    </span>
  </div>
);
