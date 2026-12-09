import {
  ArrowRight,
  Building2,
  Compass,
  Droplets,
  Hammer,
  Home,
  Info,
  Paintbrush,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  SERVICES,
  type ServiceCardItem,
  type ServiceOption,
} from '../data/ryaffanData';

interface ServicesProps {
  onSelectService: (service: ServiceOption) => void;
}

function ServiceIcon({ name }: { name: ServiceCardItem['iconName'] }) {
  const iconClass = 'h-5 w-5 text-[#245A91]';
  switch (name) {
    case 'wrench':
      return <Wrench className={iconClass} aria-hidden="true" />;
    case 'paintbrush':
      return <Paintbrush className={iconClass} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={iconClass} aria-hidden="true" />;
    case 'zap':
      return <Zap className={iconClass} aria-hidden="true" />;
    case 'hammer':
      return <Hammer className={iconClass} aria-hidden="true" />;
    case 'building':
      return <Building2 className={iconClass} aria-hidden="true" />;
    case 'home':
      return <Home className={iconClass} aria-hidden="true" />;
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
  }
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#245A91] uppercase">
            Our Services
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#102B46] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            WHAT CAN WE HELP YOU WITH?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#252D36]/85 sm:text-lg">
            Whether it&apos;s a small repair or a major home improvement
            project, we&apos;re ready to help.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-lg border border-[#DCE4ED] bg-white p-6 transition-all duration-200 hover:border-[#245A91]/40 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#EDF3F8]">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <span className="font-display text-xs font-bold tracking-wider text-[#245A91]/70 tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#102B46]">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#252D36]/80">
                  {service.summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-[#EDF3F8] pt-4 text-sm text-[#252D36]/90">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D6AC52]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {service.scopeNote && (
                  <p className="mt-4 rounded-md bg-[#EDF3F8] px-3 py-2 text-xs leading-relaxed text-[#102B46]/85">
                    {service.scopeNote}
                  </p>
                )}
              </div>

              <div className="mt-6 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService(service.formValue)}
                  className="inline-flex w-full min-h-[42px] items-center justify-center gap-2 rounded-md border border-[#102B46]/15 bg-[#EDF3F8]/70 px-4 py-2.5 text-xs font-bold tracking-wide text-[#102B46] whitespace-nowrap transition-all duration-150 group-hover:border-[#D6AC52] group-hover:bg-[#D6AC52] cursor-pointer"
                >
                  <span>REQUEST A QUOTE</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Scope Assessment Clarification Notice */}
        <div className="mt-10 flex items-start gap-3 rounded-lg border border-[#D6E0EB] bg-[#EDF3F8]/60 p-4 sm:p-5">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-[#245A91]"
            aria-hidden="true"
          />
          <p className="text-sm leading-relaxed text-[#252D36]/90">
            <strong className="font-semibold text-[#102B46]">
              Scope &amp; Assessment Note:
            </strong>{' '}
            For electrical, plumbing, and structural building enquiries, RYAFFAN
            reviews your project requirements first to assess the scope of work.
            Where regulated or specialist compliance sign-off is needed,
            appropriately qualified professionals may be required.
          </p>
        </div>
      </div>
    </section>
  );
}
