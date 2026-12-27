import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { DistributorSection } from '../components/DistributorSection';
import { PageHeader } from '../components/PageHeader';
import type { AppRoute } from '../hooks/useRoute';

interface DistributorsPageProps {
  onNavigate: (route: AppRoute) => void;
  onReserveStarterPack: () => void;
}

const STEPS = [
  {
    title: '01. Order the R750 Starter Pack',
    body: 'Receive 8 full-size BoniClean retail & 5L bulk products plus printed pricing cards delivered via PAXI or Courier.',
  },
  {
    title: '02. Sell to Repeat Local Buyers',
    body: 'Households, salons, lodges, and offices reorder cleaning consumables every 30 days, building predictable repeat income.',
  },
  {
    title: '03. Restock at Factory Wholesale',
    body: 'Reorder individual bestsellers like 5L Pine Gel and Dishwashing Liquid directly from Heidelberg with zero franchise fees.',
  },
];

const FAQS = [
  {
    q: 'Do I need a registered business to start?',
    a: 'No. Individuals, community resellers, and small businesses can all start immediately with the R750 Starter Pack.',
  },
  {
    q: 'How is my starter pack delivered?',
    a: 'Orders ship nationwide from Heidelberg, Gauteng via PEP Stores PAXI (R59.95, 3–5 business days) or Courier Door-to-Door. Orders over R650 qualify for free delivery.',
  },
  {
    q: 'Are there monthly minimum order targets?',
    a: 'No. You reorder only when your customers need stock—there are zero monthly quotas or ongoing membership fees.',
  },
  {
    q: 'Can I set my own selling prices?',
    a: 'Yes. We provide a suggested retail price sheet worth R887 per pack, and you are free to adjust margins based on your local area and bulk customer mix.',
  },
];

export function DistributorsPage({
  onNavigate,
  onReserveStarterPack,
}: DistributorsPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-12 sm:gap-16 pb-20">
      <PageHeader
        kicker="Reseller Empowerment Program · Zero Franchise Fees"
        title="Become a BoniClean Distributor"
        subtitle="Start your local cleaning supply business with our R750 wholesale starter pack, repeat-demand eco formulations, and nationwide PEP Stores PAXI dispatch."
        currentLabel="Become a Distributor"
        onNavigate={onNavigate}
      />

      {/* 3-Step Onboarding Strip */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {STEPS.map((step) => (
          <article
            key={step.title}
            className="p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-2.5"
          >
            <h2 className="font-title text-base font-semibold text-slate-heading">
              {step.title}
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-variant">
              {step.body}
            </p>
          </article>
        ))}
      </section>

      <DistributorSection onAddStarterPack={onReserveStarterPack} />

      {/* FAQ Accordion */}
      <section className="max-w-4xl mx-auto w-full px-4 sm:px-8 flex flex-col gap-5">
        <h2 className="font-headline text-2xl sm:text-3xl font-bold tracking-tight text-slate-heading">
          Frequently Asked Questions
        </h2>
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant divide-y divide-light-outline-variant">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-title text-sm sm:text-base font-semibold text-slate-heading hover:bg-light-surface-container-low/60 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-light-primary shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="px-5 pb-4 font-body text-sm leading-relaxed text-light-on-surface-variant">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
