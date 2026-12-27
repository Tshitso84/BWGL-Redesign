import { Award, ClipboardCheck, Sprout, Truck } from 'lucide-react';
import { CaseStudies } from '../components/CaseStudies';
import { PageHeader } from '../components/PageHeader';
import { TrustStrip } from '../components/TrustStrip';
import { routeToHref, type AppRoute } from '../hooks/useRoute';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

const PILLARS = [
  {
    icon: Award,
    title: 'Proudly South African Manufacturing',
    description:
      'Formulated and bottled at our Heidelberg, Gauteng facility, creating reliable local supply chains without import markups or extended stockouts.',
  },
  {
    icon: Sprout,
    title: 'Eco-Friendly Concentrates',
    description:
      'Phosphate-free, biodegradable surfactants designed for lower packaging waste—one 5L BoniClean jug replaces up to ten single-use retail spray bottles.',
  },
  {
    icon: ClipboardCheck,
    title: 'B2B Compliance & SLA Accountability',
    description:
      'Transparent itemized invoicing, safety dilution sheets, and documented supervisor sign-off for commercial offices, hospitality venues, and public-sector contracts.',
  },
  {
    icon: Truck,
    title: 'Nationwide Logistics Coverage',
    description:
      'Every household, reseller, and facility can choose affordable PEP Stores PAXI collection or tracked door-to-door courier delivery across all nine provinces.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="flex flex-col gap-12 sm:gap-16 pb-20">
      <PageHeader
        kicker="Heidelberg, Gauteng · Direct Manufacturer & Cleaning Partner"
        title="About BWGL Group & Compliance"
        subtitle="We manufacture high-yield BoniClean cleaning concentrates and deliver SLA-backed commercial cleaning services built for repeat reliability across South Africa."
        currentLabel="About & Compliance"
        onNavigate={onNavigate}
      />

      <TrustStrip />

      {/* Manufacturing & Compliance Pillars */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <article
              key={pillar.title}
              className="p-6 sm:p-7 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-3"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-light-surface-container-low text-light-primary">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <h2 className="font-title text-lg font-semibold text-slate-heading">
                {pillar.title}
              </h2>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-variant">
                {pillar.description}
              </p>
            </article>
          );
        })}
      </section>

      <CaseStudies />

      {/* Quiet CTA Band */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-8">
        <div className="p-6 sm:p-8 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-col gap-1 max-w-xl">
            <h2 className="font-headline text-xl sm:text-2xl font-bold text-slate-heading">
              Need supplier documents or a site assessment?
            </h2>
            <p className="font-body text-sm text-light-on-surface-variant">
              Our Heidelberg team responds to compliance and commercial requests within 4 business hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={routeToHref('/commercial')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/commercial');
              }}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-botanical-teal transition-colors whitespace-nowrap"
            >
              Request Commercial Quote
            </a>
            <a
              href={routeToHref('/shop')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/shop');
              }}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-slate-heading font-label text-sm font-semibold hover:bg-light-surface-container transition-colors whitespace-nowrap"
            >
              Browse BoniClean
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
