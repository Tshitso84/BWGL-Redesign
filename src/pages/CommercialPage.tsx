import { Building2, ClipboardCheck, ShieldCheck } from 'lucide-react';
import { CaseStudies } from '../components/CaseStudies';
import { PageHeader } from '../components/PageHeader';
import { QuoteSection } from '../components/QuoteSection';
import type { AppRoute } from '../hooks/useRoute';

interface CommercialPageProps {
  preselectedService?: string;
  onNavigate: (route: AppRoute) => void;
}

const COMMERCIAL_CAPABILITIES = [
  {
    icon: Building2,
    title: '01. Corporate Offices & Retail Parks',
    description:
      'Daily, weekly, and after-hours contract cleaning teams equipped with low-odour BoniClean concentrates and documented floor checklists.',
    detail: 'Dedicated site supervisor · SLA attendance logs',
  },
  {
    icon: ShieldCheck,
    title: '02. Hospitality & Food-Safe Hygiene',
    description:
      'Guest-safe fragrances and phosphate-free kitchen grease-cutters with scheduled 5L bulk replenishment delivered before stock runs low.',
    detail: 'Zero harsh chemical fumes · Predictable monthly spend',
  },
  {
    icon: ClipboardCheck,
    title: '03. Public-Sector & Tender Supply',
    description:
      'Direct-from-factory pricing for municipalities, schools, clinics, and facilities requiring reliable South African B2B compliance documentation.',
    detail: '4-hour quote turnaround · Direct invoicing',
  },
];

export function CommercialPage({
  preselectedService,
  onNavigate,
}: CommercialPageProps) {
  return (
    <div className="flex flex-col gap-12 sm:gap-16 pb-20">
      <PageHeader
        kicker="SLA-Backed Contract Cleaning & Bulk Supply"
        title="Commercial & Public-Sector Contracts"
        subtitle="Reliable cleaning operations and factory-direct 5L/25L chemical replenishment built for offices, lodges, retail centres, and public facilities across South Africa."
        currentLabel="Commercial Cleaning"
        onNavigate={onNavigate}
      />

      {/* Capabilities Grid */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {COMMERCIAL_CAPABILITIES.map((cap) => {
          const Icon = cap.icon;
          return (
            <article
              key={cap.title}
              className="h-full p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-3">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-light-surface-container-low text-light-primary">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 className="font-title text-lg font-semibold text-slate-heading">
                  {cap.title}
                </h2>
                <p className="font-body text-sm leading-relaxed text-light-on-surface-variant">
                  {cap.description}
                </p>
              </div>
              <p className="font-label text-xs font-semibold text-light-primary pt-3 border-t border-light-outline-variant/60">
                {cap.detail}
              </p>
            </article>
          );
        })}
      </section>

      <QuoteSection preselectedService={preselectedService || 'Commercial Contract Cleaning'} />
      <CaseStudies />
    </div>
  );
}
