import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Home,
  X,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryItem,
  type ServiceOption,
} from '../data/ryaffanData';

const FILTER_TABS = [
  'All',
  'Painting',
  'Renovations & Construction',
  'Bathrooms & Plumbing',
  'Roofing & Repairs',
] as const;

type FilterTab = (typeof FILTER_TABS)[number];

interface GalleryProps {
  onSelectService: (service: ServiceOption) => void;
}

export function Gallery({ onSelectService }: GalleryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.filterGroup === activeFilter);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="our-work" className="bg-[#F4F5F7] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#245A91] uppercase">
              Our Work
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#102B46] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              SEE WHAT&apos;S POSSIBLE
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#252D36]/85">
              Illustrative examples of the residential painting, renovation,
              bathroom, roofing, repair, and construction projects we can help
              you plan and quote.
            </p>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter project gallery"
            className="flex flex-wrap gap-1.5 rounded-lg border border-[#DCE4ED] bg-white p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(tab);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#102B46] text-white'
                      : 'text-[#252D36] hover:bg-[#EDF3F8]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-lg border border-[#DCE4ED] bg-white transition-shadow duration-200 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[#EDF3F8] text-left cursor-pointer"
                aria-label={`View larger image: ${item.title}`}
              >
                {!failedImages[item.id] ? (
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(item.id)}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EDF3F8] to-[#D6E0EB] p-6 text-center">
                    <Home className="h-8 w-8 text-[#245A91]" aria-hidden="true" />
                    <span className="mt-2 font-display text-sm font-bold text-[#102B46]">
                      {item.title}
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-[#102B46]/0 transition-colors duration-200 group-hover:bg-[#102B46]/25" />
                <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/95 text-[#102B46] opacity-90 shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <div className="p-5">
                <p className="text-xs font-medium text-[#245A91]">
                  {item.category} <span aria-hidden="true">·</span> Illustrative Example
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#102B46]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#252D36]/80">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102B46]/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-lg border border-white/15 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-3.5">
              <div>
                <p className="text-xs font-medium text-[#245A91]">
                  {activeItem.category} <span aria-hidden="true">·</span>{' '}
                  Illustrative Example
                </p>
                <h3 className="font-display text-base font-bold text-[#102B46] sm:text-lg">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DCE4ED] text-[#102B46] hover:bg-[#EDF3F8] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#102B46]">
              {!failedImages[activeItem.id] ? (
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-white">
                  {activeItem.title}
                </div>
              )}

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#102B46] shadow-md hover:bg-white cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex + 1) % filteredItems.length
                      )
                    }
                    aria-label="Next image"
                    className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#102B46] shadow-md hover:bg-white cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#252D36]/85">{activeItem.caption}</p>
              <button
                type="button"
                onClick={() => {
                  const related = activeItem.relatedService;
                  setLightboxIndex(null);
                  onSelectService(related);
                }}
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#D6AC52] px-4 py-2 text-xs font-bold tracking-wide text-[#102B46] whitespace-nowrap hover:bg-[#c59a40] cursor-pointer"
              >
                <span>REQUEST SIMILAR QUOTE</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
