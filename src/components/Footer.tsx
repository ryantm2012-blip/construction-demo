import { Mail, MessageCircle } from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICES,
  type ServiceOption,
} from '../data/ryaffanData';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { RyaffanLogo } from './RyaffanLogo';

interface FooterProps {
  onSelectService: (service: ServiceOption) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Services', href: '#services' },
  { label: 'Request a Quote', href: '#quote' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Work', href: '#our-work' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export function Footer({ onSelectService }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#102B46] text-[#EDF3F8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="RYAFFAN Home" className="inline-block">
              <RyaffanLogo variant="light" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#EDF3F8]/80">
              Practical residential construction, renovations, repairs,
              painting, plumbing, electrical, and roofing assistance built on
              clear communication and dependable workmanship.
            </p>
            <p className="mt-5 font-display text-xs font-bold tracking-[0.14em] text-[#D6AC52]">
              RYAFFAN | BUILDING BETTER HOMES.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#D6AC52] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#EDF3F8]/85 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#D6AC52] uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.formValue)}
                    className="text-left text-[#EDF3F8]/85 transition-colors hover:text-white cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#D6AC52] uppercase">
              Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="flex items-start gap-2.5 text-[#EDF3F8]/90 transition-colors hover:text-white"
              >
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D6AC52]"
                  aria-hidden="true"
                />
                <span className="break-all">{BUSINESS_INFO.email}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#EDF3F8]/90 transition-colors hover:text-white tabular-nums"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#D6AC52]"
                  aria-hidden="true"
                />
                <span>{BUSINESS_INFO.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-8 text-xs text-[#EDF3F8]/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="font-medium text-[#EDF3F8]/85">
            RYAFFAN | BUILDING BETTER HOMES.
          </p>
        </div>
      </div>
    </footer>
  );
}
