import { Mail, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/ryaffanData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Contact() {
  return (
    <section id="contact" className="bg-[#EDF3F8] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-[#D6E0EB] bg-white p-8 shadow-sm sm:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#245A91] uppercase">
                Contact Us
              </p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#102B46] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                READY TO GET STARTED?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#252D36]/85 sm:text-lg">
                Tell us about your project. We&apos;d love to hear from you.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#252D36]/80">
                You can request a quotation directly online, by email, or via
                WhatsApp without needing to make an in-person appointment first.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="space-y-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#245A91] uppercase">
                    Business
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-[#102B46]">
                    {BUSINESS_INFO.name}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#245A91] uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="mt-0.5 inline-block text-base font-medium text-[#102B46] underline decoration-[#D6AC52]/60 underline-offset-4 hover:text-[#245A91]"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#245A91] uppercase">
                    WhatsApp
                  </p>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-base font-medium text-[#102B46] underline decoration-[#D6AC52]/60 underline-offset-4 hover:text-[#245A91] tabular-nums"
                  >
                    {BUSINESS_INFO.whatsappDisplay}
                  </a>
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <a
                    href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
                      'Project Enquiry — RYAFFAN'
                    )}`}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[#102B46] px-5 py-2.5 text-sm font-bold tracking-wide text-white whitespace-nowrap transition-colors hover:bg-[#245A91]"
                  >
                    <Mail className="h-4 w-4 text-[#D6AC52]" aria-hidden="true" />
                    <span>EMAIL US</span>
                  </a>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[#D6AC52] px-5 py-2.5 text-sm font-bold tracking-wide text-[#102B46] whitespace-nowrap transition-colors hover:bg-[#c59a40]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WHATSAPP US</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
