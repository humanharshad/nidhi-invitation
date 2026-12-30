import React, { useState } from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { WEDDING_CONFIG, buildWhatsAppUrl } from '../data/weddingConfig';
import { FloralDivider } from './Botanicals';

const PRESET_BLESSINGS = [
  'Wishing Nidhi & Keval a lifetime of love and laughter.',
  'May Shri Chamunda Mataji always bless this beautiful union.',
  'So excited to celebrate with the Nanera family!',
];

export const WishesSection: React.FC = () => {
  const [name, setName] = useState('');
  const [wish, setWish] = useState('');
  const [error, setError] = useState('');

  const handleSendWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !wish.trim()) {
      setError('Please enter both your name and your blessing.');
      return;
    }
    setError('');
    const text = `Blessings for ${WEDDING_CONFIG.bride.firstName} & ${WEDDING_CONFIG.groom.firstName}\n\nFrom: ${name.trim()}\n"${wish.trim()}"`;
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="wishes" className="py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-sage-deep mb-3">
            Blessings &amp; Wishes
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal">
            Leave a Blessing
          </h2>
          <FloralDivider className="mt-4" />
          <p className="mt-4 text-sm text-charcoal-soft max-w-md mx-auto leading-relaxed">
            A public guestbook requires a connected database. For now, send your heartfelt blessings directly to the Nanera family on WhatsApp.
          </p>
        </div>

        <form onSubmit={handleSendWish} className="paper-card rounded-sm p-6 sm:p-10 space-y-5">
          {/* Quick predefined blessings */}
          <div className="flex flex-wrap gap-2">
            {PRESET_BLESSINGS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setWish(preset)}
                className="text-[11px] px-3 py-1.5 rounded-full border border-gold/30 bg-ivory text-charcoal-soft hover:border-blush-deep/60 hover:text-charcoal transition-colors"
              >
                {preset}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-sm border border-gold/35 bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-soft/50 focus:outline-none focus:border-gold"
          />

          <textarea
            rows={3}
            value={wish}
            onChange={(e) => setWish(e.target.value)}
            placeholder="Write a blessing for Nidhi & Keval…"
            className="w-full rounded-sm border border-gold/35 bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-soft/50 focus:outline-none focus:border-gold resize-none"
          />

          {error && <p className="text-xs text-blush-deep">{error}</p>}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-sm border border-gold bg-transparent hover:bg-gold/10 text-charcoal py-3 px-6 text-xs uppercase tracking-[0.22em] transition-colors"
          >
            <Heart className="w-3.5 h-3.5 text-blush-deep" />
            Send Blessing via WhatsApp
            <MessageCircle className="w-3.5 h-3.5 text-sage-deep" />
          </button>
        </form>
      </div>
    </section>
  );
};
