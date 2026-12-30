import React, { useState } from 'react';
import { MessageCircle, Check } from 'lucide-react';
import { WEDDING_CONFIG, buildWhatsAppUrl } from '../data/weddingConfig';
import { FloralDivider } from './Botanicals';

export const RsvpSection: React.FC = () => {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState<'accept' | 'decline'>('accept');
  const [guests, setGuests] = useState('2');
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    'raasni-ramjhat',
    'swaruchi-bhojan',
    'hast-melap',
  ]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name or family name.');
      return;
    }
    setError('');

    const eventTitles = WEDDING_CONFIG.events
      .filter((ev) => selectedEvents.includes(ev.id))
      .map((ev) => ev.title)
      .join(', ');

    const lines = [
      `Namaste ${WEDDING_CONFIG.hostContact.familyName},`,
      `RSVP for ${WEDDING_CONFIG.bride.firstName} & ${WEDDING_CONFIG.groom.firstName}'s Wedding`,
      '',
      `Guest / Family: ${name.trim()}`,
      `Response: ${attendance === 'accept' ? 'Joyfully Accepting' : 'Regretfully Declining'}`,
      attendance === 'accept' ? `Number of Guests: ${guests}` : '',
      attendance === 'accept' && eventTitles ? `Functions: ${eventTitles}` : '',
      message.trim() ? `Message: ${message.trim()}` : '',
    ].filter(Boolean);

    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="rsvp" className="py-20 sm:py-28 px-5 sm:px-8 bg-cream/60 border-y border-gold/15">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-sage-deep mb-3">
            Kindly Respond
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal">RSVP</h2>
          <FloralDivider className="mt-4" />
          <p className="mt-4 text-sm text-charcoal-soft max-w-md mx-auto leading-relaxed">
            WhatsApp will open with your RSVP message ready. Choose the family contact and send it there.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="paper-card rounded-sm p-6 sm:p-10 space-y-6">
          {/* Guest Name */}
          <div>
            <label
              htmlFor="rsvp-name"
              className="block text-[11px] uppercase tracking-[0.22em] text-charcoal-soft mb-2"
            >
              Guest / Family Name *
            </label>
            <input
              id="rsvp-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Shri Rajeshbhai Patel & Family"
              className="w-full rounded-sm border border-gold/35 bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-soft/50 focus:outline-none focus:border-gold"
            />
            {error && <p className="mt-1.5 text-xs text-blush-deep">{error}</p>}
          </div>

          {/* Attendance Toggle */}
          <div>
            <span className="block text-[11px] uppercase tracking-[0.22em] text-charcoal-soft mb-2.5">
              Attendance Confirmation
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAttendance('accept')}
                className={`py-3 px-4 rounded-sm border text-xs uppercase tracking-[0.18em] transition-colors ${
                  attendance === 'accept'
                    ? 'bg-sage-deep text-ivory border-sage-deep'
                    : 'bg-ivory text-charcoal-soft border-gold/35 hover:border-gold'
                }`}
              >
                Joyfully Accepting
              </button>
              <button
                type="button"
                onClick={() => setAttendance('decline')}
                className={`py-3 px-4 rounded-sm border text-xs uppercase tracking-[0.18em] transition-colors ${
                  attendance === 'decline'
                    ? 'bg-charcoal text-ivory border-charcoal'
                    : 'bg-ivory text-charcoal-soft border-gold/35 hover:border-gold'
                }`}
              >
                Regretfully Declining
              </button>
            </div>
          </div>

          {attendance === 'accept' && (
            <>
              {/* Number of Guests */}
              <div>
                <label
                  htmlFor="rsvp-guests"
                  className="block text-[11px] uppercase tracking-[0.22em] text-charcoal-soft mb-2"
                >
                  Number of Guests
                </label>
                <select
                  id="rsvp-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full rounded-sm border border-gold/35 bg-ivory px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold"
                >
                  {['1', '2', '3', '4', '5', '6', '7+'].map((count) => (
                    <option key={count} value={count}>
                      {count} {count === '1' ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Functions Selection */}
              <div>
                <span className="block text-[11px] uppercase tracking-[0.22em] text-charcoal-soft mb-2.5">
                  Functions You Plan to Attend
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {WEDDING_CONFIG.events.map((ev) => {
                    const checked = selectedEvents.includes(ev.id);
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => toggleEvent(ev.id)}
                        className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-sm border text-left text-xs transition-colors ${
                          checked
                            ? 'bg-blush/15 border-blush-deep/60 text-charcoal'
                            : 'bg-ivory border-gold/25 text-charcoal-soft hover:border-gold/50'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-[2px] flex items-center justify-center border shrink-0 ${
                            checked
                              ? 'bg-blush-deep border-blush-deep text-ivory'
                              : 'border-gold/45 bg-transparent'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <span className="truncate">{ev.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* Personal Message */}
          <div>
            <label
              htmlFor="rsvp-message"
              className="block text-[11px] uppercase tracking-[0.22em] text-charcoal-soft mb-2"
            >
              Personal Note (Optional)
            </label>
            <textarea
              id="rsvp-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share a warm note or arrival detail…"
              className="w-full rounded-sm border border-gold/35 bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-soft/50 focus:outline-none focus:border-gold resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2.5 rounded-sm bg-charcoal hover:bg-charcoal/90 text-ivory py-3.5 px-6 text-xs uppercase tracking-[0.22em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <MessageCircle className="w-4 h-4 text-gold-light" />
            Send RSVP on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
};
