import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RyaffanLogo } from './RyaffanLogo';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Work', href: '#our-work' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onRequestQuoteClick: () => void;
}

export function Navbar({ onRequestQuoteClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#D6E0EB] shadow-sm'
          : 'bg-white border-b border-[#E5ECF2]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2"
          aria-label="RYAFFAN Home"
        >
          <RyaffanLogo variant="dark" />
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#252D36] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#102B46] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#D6AC52] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onRequestQuoteClick();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#D6AC52] px-5 py-2.5 text-sm font-semibold text-[#102B46] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#c59a40] active:scale-[0.99] cursor-pointer"
          >
            Request a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-md border border-[#D6E0EB] bg-white text-[#102B46] transition-colors hover:bg-[#EDF3F8] cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#E5ECF2] bg-white px-4 pb-5 pt-3 shadow-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-[#252D36] transition-colors hover:bg-[#EDF3F8] hover:text-[#102B46]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#E5ECF2]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestQuoteClick();
                }}
                className="flex w-full min-h-[44px] items-center justify-center rounded-md bg-[#D6AC52] px-5 py-3 text-sm font-bold text-[#102B46] transition-colors hover:bg-[#c59a40] cursor-pointer"
              >
                Request a Quote
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
