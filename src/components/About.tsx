import { useState } from 'react';
import { Check, Hammer } from 'lucide-react';

const HIGHLIGHTS = [
  {
    title: 'QUALITY WORKMANSHIP',
    description:
      'Careful attention to preparation, materials, and neat finishes on every repair or build.',
  },
  {
    title: 'RELIABLE SERVICE',
    description:
      'Clear communication from your initial enquiry through to scope assessment and quotation.',
  },
  {
    title: 'CUSTOMER-FOCUSED SOLUTIONS',
    description:
      'Practical options tailored to your home, your priorities, and your project requirements.',
  },
];

export function About() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Story & Highlights */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#245A91] uppercase">
                About Us
              </p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#102B46] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                ABOUT RYAFFAN
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#252D36]/90">
                <p>
                  At RYAFFAN, we believe every home deserves care, attention
                  and quality workmanship. From everyday household repairs to
                  painting, renovations and construction projects, our goal is
                  to provide practical solutions that help homeowners improve
                  their living spaces.
                </p>
                <p>
                  We understand that every project is different. That&apos;s why
                  we take the time to understand your needs, assess the work
                  required and provide a quotation suited to your project.
                </p>
                <p>
                  Whether you need something repaired, refreshed or completely
                  transformed, RYAFFAN is ready to help.
                </p>
              </div>
            </div>

            {/* Three Feature Highlights */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#E2E8F0] pt-8 sm:grid-cols-3">
              {HIGHLIGHTS.map((item) => (
                <div key={item.title} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#EDF3F8] text-[#102B46]">
                      <Check
                        className="h-3.5 w-3.5 text-[#D6AC52]"
                        strokeWidth={2.75}
                        aria-hidden="true"
                      />
                    </span>
                    <h3 className="font-display text-xs font-bold tracking-wider text-[#102B46]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-[#252D36]/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Craftsmanship Photograph */}
          <div className="lg:col-span-6">
            <div className="relative h-72 overflow-hidden rounded-lg border border-[#DCE4ED] bg-[#EDF3F8] sm:h-96 lg:h-full lg:min-h-[440px]">
              {!imageError ? (
                <img
                  src="/src/assets/images/about_craftsmanship_1796720208854.jpg"
                  alt="Builder measuring interior timber door joinery inside a sunlit renovated home"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EDF3F8] to-[#D6E0EB] p-8 text-center">
                  <Hammer
                    className="h-10 w-10 text-[#245A91]"
                    aria-hidden="true"
                  />
                  <p className="mt-3 font-display text-sm font-bold text-[#102B46]">
                    RYAFFAN Home Craftsmanship
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
