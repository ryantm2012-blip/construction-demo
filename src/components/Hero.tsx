import { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface HeroProps {
  onRequestQuoteClick: () => void;
}

export function Hero({ onRequestQuoteClick }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#102B46] text-white"
    >
      {/* Background Photo Layer with Scrim */}
      <div className="absolute inset-0">
        {!imageError ? (
          <img
            src="/src/assets/images/hero_construction_1796720208284.jpg"
            alt="Modern residential construction and home renovation project"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#102B46] via-[#183C61] to-[#245A91]" />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(16, 43, 70, 0.94) 0%, rgba(16, 43, 70, 0.84) 54%, rgba(16, 43, 70, 0.56) 100%)',
          }}
        />
      </div>

      {/* Foreground Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#D6AC52]" aria-hidden="true" />
            <p className="text-sm font-medium tracking-wide text-[#EDF3F8]">
              Your home. Your vision. Our commitment.
            </p>
          </div>

          <h1
            className="font-display font-extrabold tracking-tight text-white"
            style={{
              fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)',
              lineHeight: 1.08,
              textWrap: 'balance',
            }}
          >
            BUILDING BETTER HOMES. ONE PROJECT AT A TIME.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#EDF3F8]/95 sm:text-lg">
            From everyday home repairs to complete renovations, RYAFFAN is here
            to help you maintain, improve and transform your home with reliable
            workmanship and professional service.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onRequestQuoteClick}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#D6AC52] px-7 py-3.5 text-sm font-bold tracking-wide text-[#102B46] whitespace-nowrap shrink-0 shadow-sm transition-all duration-150 hover:bg-[#c59a40] hover:-translate-y-0.5 cursor-pointer"
            >
              <span>REQUEST A QUOTE</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold tracking-wide text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-all duration-150 hover:bg-white/20 hover:border-white/70"
            >
              <MessageCircle className="h-4 w-4 text-[#D6AC52]" aria-hidden="true" />
              <span>CHAT ON WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
