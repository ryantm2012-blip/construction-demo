import { Quote } from 'lucide-react';
import { DEMO_TESTIMONIALS } from '../data/ryaffanData';

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#245A91] uppercase">
            Testimonials
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#102B46] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            WHAT OUR CLIENTS SAY
          </h2>
          <p className="mt-3 text-sm font-medium text-[#252D36]/75">
            DEMO TESTIMONIALS — Fictional demonstration examples illustrating
            how clients describe the RYAFFAN enquiry and quotation experience.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {DEMO_TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-[#DCE4ED] bg-[#F8FAFC] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote
                    className="h-6 w-6 text-[#D6AC52]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-[#245A91]/80">
                    Demo Preview
                  </span>
                </div>

                <blockquote className="mt-5 text-sm leading-relaxed text-[#252D36] sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3.5 border-t border-[#E2E8F0] pt-5">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D6AC52] bg-[#102B46] font-display text-xs font-bold tracking-wider text-white"
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-[#102B46]">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#252D36]/75">{item.service}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
