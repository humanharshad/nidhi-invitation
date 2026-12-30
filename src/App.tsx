import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Share2, ExternalLink, Clock, Sparkles } from 'lucide-react';
import {
  WEDDING_CONFIG,
  buildGoogleCalendarUrl,
  buildWhatsAppUrl,
} from './data/weddingConfig';
import { BotanicalCorner, FloralDivider, WaxSealMonogram } from './components/Botanicals';
import { EnvelopeOpening } from './components/EnvelopeOpening';
import { Countdown } from './components/Countdown';
import { GallerySection } from './components/GallerySection';
import { RsvpSection } from './components/RsvpSection';
import { WishesSection } from './components/WishesSection';
import { MusicToggle } from './components/MusicToggle';

export default function App() {
  const [opened, setOpened] = useState(false);

  const handleShare = () => {
    const shareText = `॥ ${WEDDING_CONFIG.invocationGujarati} ॥\n\nWith the blessings of ${WEDDING_CONFIG.kuldeviLine}, the ${WEDDING_CONFIG.hostContact.familyName} warmly invites you to celebrate the wedding of ${WEDDING_CONFIG.bride.firstName} & ${WEDDING_CONFIG.groom.firstName}.\n\n${WEDDING_CONFIG.weddingDate.display}\nBapa Sitaram Farm, Surat`;
    const url = `https://wa.me/?text=${encodeURIComponent(shareText + (window.location.href ? `\n\n${window.location.href}` : ''))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal relative">
      {/* Interactive Opening Envelope */}
      <AnimatePresence>
        {!opened && <EnvelopeOpening onOpenComplete={() => setOpened(true)} />}
      </AnimatePresence>

      {/* Main Invitation Content */}
      <main className="relative overflow-hidden">
        {/* Top subtle sticky nav */}
        <header className="sticky top-0 z-30 bg-ivory/88 backdrop-blur-md border-b border-gold/15">
          <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between">
            <a
              href="#top"
              className="font-editorial text-lg tracking-[0.18em] text-charcoal hover:text-gold transition-colors"
            >
              N <span className="text-gold">&amp;</span> K
            </a>
            <nav className="hidden sm:flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-charcoal-soft">
              <a href="#bride" className="hover:text-charcoal transition-colors">
                The Bride
              </a>
              <a href="#events" className="hover:text-charcoal transition-colors">
                Events
              </a>
              <a href="#venues" className="hover:text-charcoal transition-colors">
                Venue
              </a>
              <a href="#rsvp" className="hover:text-charcoal transition-colors">
                RSVP
              </a>
            </nav>
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-charcoal-soft hover:text-charcoal transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 text-gold" />
              <span>Share</span>
            </button>
          </div>
        </header>

        {/* SECTION 02: MAIN INVITATION HERO */}
        <section
          id="top"
          className="relative min-h-[88svh] flex flex-col items-center justify-center px-5 sm:px-8 py-20 sm:py-28 text-center"
        >
          <BotanicalCorner className="absolute -top-8 -left-8 w-44 h-44 sm:w-72 sm:h-72 opacity-60 rotate-180" />
          <BotanicalCorner className="absolute -bottom-8 -right-8 w-44 h-44 sm:w-72 sm:h-72 opacity-60" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-2xl mx-auto"
          >
            <p className="font-gujarati-serif text-gold text-base sm:text-lg tracking-wider mb-1">
              {WEDDING_CONFIG.invocationGujarati}
            </p>
            <p className="font-gujarati-serif text-charcoal-soft text-xs sm:text-sm tracking-wide mb-8">
              {WEDDING_CONFIG.kuldeviLine}
            </p>

            <p className="text-[11px] uppercase tracking-[0.28em] text-sage-deep mb-4">
              {WEDDING_CONFIG.bride.parents.mother} &amp; {WEDDING_CONFIG.bride.parents.father}
            </p>
            <p className="text-sm text-charcoal-soft max-w-md mx-auto leading-relaxed mb-8">
              Cordially invite you and your family to celebrate the wedding of their beloved daughter
            </p>

            <h1 className="font-editorial text-5xl sm:text-7xl md:text-[5.25rem] text-charcoal leading-[1.04] tracking-tight">
              <span className="block">{WEDDING_CONFIG.bride.firstName}</span>
              <span className="block font-script-accent text-blush-deep text-4xl sm:text-5xl my-1">
                weds
              </span>
              <span className="block">{WEDDING_CONFIG.groom.firstName}</span>
            </h1>

            <FloralDivider className="my-8" />

            <p className="font-editorial text-xl sm:text-2xl text-charcoal tracking-wide">
              {WEDDING_CONFIG.weddingDate.display}
            </p>
            <p className="mt-1.5 text-xs uppercase tracking-[0.26em] text-charcoal-soft">
              Bapa Sitaram Farm · {WEDDING_CONFIG.weddingDate.city}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href="#events"
                className="w-full sm:w-auto px-7 py-3 rounded-sm bg-charcoal text-ivory text-[11px] uppercase tracking-[0.24em] hover:bg-charcoal/90 transition-colors"
              >
                View Celebrations
              </a>
              <a
                href="#rsvp"
                className="w-full sm:w-auto px-7 py-3 rounded-sm border border-gold/60 text-charcoal text-[11px] uppercase tracking-[0.24em] hover:bg-gold/10 transition-colors"
              >
                RSVP on WhatsApp
              </a>
            </div>
          </motion.div>
        </section>

        {/* SECTION 03: MEET THE BRIDE */}
        <section id="bride" className="py-20 sm:py-28 px-5 sm:px-8 bg-cream/55 border-y border-gold/15">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="md:col-span-5"
            >
              <div className="paper-card p-3 rounded-sm">
                <div className="aspect-[3/4] rounded-[2px] overflow-hidden border border-gold/20 bg-cream">
                  <img
                    src="/photos/couple-blush.jpg"
                    alt="Nidhi & Keval"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="md:col-span-7 text-center md:text-left"
            >
              <p className="text-[11px] uppercase tracking-[0.28em] text-sage-deep mb-3">
                Meet the Bride
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal mb-3">
                {WEDDING_CONFIG.bride.fullName}
              </h2>
              <p className="font-gujarati-serif text-gold text-sm mb-6">
                {WEDDING_CONFIG.bride.gujaratiName} · સુપુત્રી {WEDDING_CONFIG.bride.parents.gujarati}
              </p>
              <p className="text-sm sm:text-base text-charcoal-soft leading-relaxed mb-5">
                {WEDDING_CONFIG.bride.intro}
              </p>
              <p className="text-xs italic text-charcoal-soft/80 border-l-2 border-blush pl-4 py-1 text-left">
                {WEDDING_CONFIG.bride.note}
              </p>
            </motion.div>
          </div>
        </section>

        {/* SECTION 04: THE COUPLE */}
        <section className="py-20 sm:py-28 px-5 sm:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-[11px] uppercase tracking-[0.28em] text-sage-deep mb-3">
              Two Families, One Journey
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal">The Couple</h2>
            <FloralDivider className="mt-4 mb-12" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-center">
              <div className="paper-card rounded-sm p-8">
                <p className="text-[10px] uppercase tracking-[0.26em] text-blush-deep mb-2">
                  The Bride
                </p>
                <h3 className="font-editorial text-3xl text-charcoal mb-1">
                  {WEDDING_CONFIG.bride.title} {WEDDING_CONFIG.bride.firstName}
                </h3>
                <p className="font-gujarati-serif text-xs text-gold mb-4">
                  {WEDDING_CONFIG.bride.gujaratiName}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-charcoal-soft mb-1">
                  Daughter of
                </p>
                <p className="text-sm text-charcoal font-medium leading-relaxed">
                  {WEDDING_CONFIG.bride.parents.mother}
                  <br />
                  &amp; {WEDDING_CONFIG.bride.parents.father}
                </p>
              </div>

              <div className="paper-card rounded-sm p-8">
                <p className="text-[10px] uppercase tracking-[0.26em] text-sage-deep mb-2">
                  The Groom
                </p>
                <h3 className="font-editorial text-3xl text-charcoal mb-1">
                  {WEDDING_CONFIG.groom.title} {WEDDING_CONFIG.groom.firstName}
                </h3>
                <p className="font-gujarati-serif text-xs text-gold mb-4">
                  {WEDDING_CONFIG.groom.gujaratiName}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-charcoal-soft mb-1">
                  Son of
                </p>
                <p className="text-sm text-charcoal font-medium leading-relaxed">
                  {WEDDING_CONFIG.groom.parents.mother}
                  <br />
                  &amp; {WEDDING_CONFIG.groom.parents.father}
                </p>
              </div>
            </div>

            {/* Family Names from PDF Page 11 */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {WEDDING_CONFIG.families.map((group) => (
                <div key={group.title} className="rounded-sm border border-gold/25 bg-cream/40 p-6 sm:p-7">
                  <h4 className="font-editorial text-2xl text-charcoal mb-0.5">{group.title}</h4>
                  <p className="font-gujarati-serif text-xs text-gold mb-4">{group.gujaratiTitle}</p>
                  <ul className="space-y-2 text-sm text-charcoal-soft">
                    {group.members.map((member) => (
                      <li key={member.name} className="flex flex-col">
                        <span className="text-charcoal">{member.name}</span>
                        {member.gujaratiName && (
                          <span className="font-gujarati-serif text-[11px] text-charcoal-soft/75">
                            {member.gujaratiName}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 05: WEDDING CELEBRATIONS */}
        <section id="events" className="py-20 sm:py-28 px-5 sm:px-8 bg-cream/60 border-y border-gold/15">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-[11px] uppercase tracking-[0.28em] text-sage-deep mb-3">
                Schedule of Events
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal">
                Wedding Celebrations
              </h2>
              <FloralDivider className="mt-4" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {WEDDING_CONFIG.events.map((event, idx) => {
                const borderAccent =
                  event.accent === 'blush'
                    ? 'border-t-blush'
                    : event.accent === 'sage'
                      ? 'border-t-sage'
                      : 'border-t-gold';

                return (
                  <motion.article
                    key={event.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: idx * 0.05 }}
                    className={`paper-card rounded-sm p-6 sm:p-8 border-t-[3px] ${borderAccent} flex flex-col`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="font-editorial text-3xl text-charcoal leading-tight">
                          {event.title}
                        </h3>
                        <p className="font-gujarati-serif text-xs text-gold mt-0.5">
                          {event.gujaratiTitle}
                        </p>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.22em] px-2.5 py-1 rounded-full bg-cream border border-gold/25 text-charcoal-soft shrink-0">
                        {event.day}
                      </span>
                    </div>

                    <p className="text-sm text-charcoal-soft leading-relaxed mb-5">
                      {event.description}
                    </p>

                    <div className="space-y-2 text-sm text-charcoal mt-auto mb-6">
                      <div className="flex items-center gap-2.5">
                        <Calendar className="w-4 h-4 text-gold shrink-0" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-gold shrink-0" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                        <span>
                          <strong className="font-medium">{event.venue}</strong>
                          <br />
                          <span className="text-xs text-charcoal-soft">{event.address}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5 pt-4 border-t border-gold/20">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.mapQuery)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-gold/40 text-[11px] uppercase tracking-[0.18em] text-charcoal hover:bg-gold/10 transition-colors"
                      >
                        <MapPin className="w-3.5 h-3.5 text-sage-deep" />
                        Directions
                      </a>
                      <a
                        href={buildGoogleCalendarUrl(event)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-gold/40 text-[11px] uppercase tracking-[0.18em] text-charcoal hover:bg-gold/10 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-blush-deep" />
                        Add to Calendar
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 06: COUNTDOWN */}
        <section className="py-20 sm:py-24 px-5 sm:px-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-sage-deep mb-3">
            Counting Down to the Wedding
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal mb-3">
            26 January 2027
          </h2>
            <p className="text-xs uppercase tracking-[0.24em] text-charcoal-soft mb-10">
            7:00 PM · Surat, Gujarat
          </p>
          <Countdown />
        </section>

        {/* SECTION 07: PHOTO GALLERY */}
        <GallerySection />

        {/* SECTION 08: VENUE & DIRECTIONS */}
        <section id="venues" className="py-20 sm:py-28 px-5 sm:px-8 bg-cream/45 border-t border-gold/15">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-[11px] uppercase tracking-[0.28em] text-sage-deep mb-3">
                Getting There
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal">
                Venue &amp; Directions
              </h2>
              <FloralDivider className="mt-4" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {WEDDING_CONFIG.venues.map((venue) => (
                <div key={venue.id} className="paper-card rounded-sm p-7 flex flex-col">
                  <Sparkles className="w-5 h-5 text-gold mb-3" />
                  <h3 className="font-editorial text-3xl text-charcoal">{venue.name}</h3>
                  <p className="font-gujarati-serif text-xs text-gold mt-0.5 mb-3">
                    {venue.gujaratiName}
                  </p>
                  <p className="text-sm text-charcoal font-medium mb-1">{venue.address}</p>
                  <p className="text-xs text-sage-deep mb-3">{venue.eventsLabel}</p>
                  <p className="text-sm text-charcoal-soft leading-relaxed mb-6">
                    {venue.description}
                  </p>
                  <a
                    href={venue.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center gap-2 rounded-sm bg-charcoal text-ivory py-3 px-5 text-[11px] uppercase tracking-[0.22em] hover:bg-charcoal/90 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 text-gold-light" />
                    Open in Google Maps
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 09: RSVP */}
        <RsvpSection />

        {/* SECTION 10: BLESSINGS & WISHES */}
        <WishesSection />

        {/* SECTION 11: FINAL INVITATION & FOOTER */}
        <footer className="relative py-20 sm:py-24 px-5 sm:px-8 bg-cream/70 border-t border-gold/25 text-center overflow-hidden">
          <BotanicalCorner className="absolute -bottom-8 -left-8 w-44 h-44 opacity-50 -rotate-90" />
          <BotanicalCorner className="absolute -bottom-8 -right-8 w-44 h-44 opacity-50" />

          <div className="relative z-10 max-w-xl mx-auto">
            <WaxSealMonogram initials="N·K" className="w-16 h-16 mx-auto mb-6" />
            <p className="font-gujarati-serif text-gold text-sm mb-2">
              {WEDDING_CONFIG.hostContact.gujaratiFamilyName} આપનું હાર્દિક સ્વાગત કરે છે
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-charcoal mb-2">
              {WEDDING_CONFIG.bride.firstName} <span className="text-gold italic">&amp;</span>{' '}
              {WEDDING_CONFIG.groom.firstName}
            </h2>
            <p className="text-xs uppercase tracking-[0.26em] text-charcoal-soft mb-6">
              {WEDDING_CONFIG.weddingDate.display} · Surat
            </p>
            <p className="text-sm text-charcoal-soft leading-relaxed mb-8">
              We kindly request you to consider this digital invitation as a personal invitation from our family and grace the occasion with your presence and blessings.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
              <button
                type="button"
                onClick={handleShare}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm bg-charcoal text-ivory px-6 py-3 text-[11px] uppercase tracking-[0.22em] hover:bg-charcoal/90 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5 text-gold-light" />
                Share on WhatsApp
              </button>
            </div>

            <p className="text-[11px] text-charcoal-soft/75">{WEDDING_CONFIG.hashtag}</p>
          </div>
        </footer>
      </main>

      <MusicToggle />
    </div>
  );
}
