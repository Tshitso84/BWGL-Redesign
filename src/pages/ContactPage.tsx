import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { QuoteSection } from '../components/QuoteSection';
import { ShippingEstimator } from '../components/ShippingEstimator';
import { EMAIL_ADDRESS, PHONE_DISPLAY, buildWhatsAppUrl } from '../data/catalog';
import type { AppRoute } from '../hooks/useRoute';

interface ContactPageProps {
  cartSubtotal: number;
  preselectedService?: string;
  onNavigate: (route: AppRoute) => void;
}

export function ContactPage({
  cartSubtotal,
  preselectedService,
  onNavigate,
}: ContactPageProps) {
  return (
    <div className="flex flex-col gap-12 sm:gap-16 pb-20">
      <PageHeader
        kicker="Direct Dispatch & Quote Desk"
        title="Contact BWGL Group"
        subtitle="Reach our Heidelberg, Gauteng team for commercial cleaning proposals, bulk BoniClean pricing, or distributor starter pack support. Quotes are answered within 4 business hours."
        currentLabel="Contact"
        onNavigate={onNavigate}
      />

      {/* Contact Quick Cards */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-2">
          <MapPin className="w-5 h-5 text-light-primary" aria-hidden="true" />
          <h2 className="font-title text-sm font-semibold text-slate-heading">Factory &amp; Dispatch</h2>
          <p className="font-body text-sm text-light-on-surface-variant">
            Merz Street, Heidelberg, Gauteng 1441
          </p>
        </div>

        <div className="p-5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-2">
          <Clock className="w-5 h-5 text-light-primary" aria-hidden="true" />
          <h2 className="font-title text-sm font-semibold text-slate-heading">Business Hours</h2>
          <p className="font-body text-sm text-light-on-surface-variant">
            Mon–Fri 08:00–17:00 · 4h quote turnaround
          </p>
        </div>

        <a
          href="tel:0823076510"
          className="p-5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm hover:border-light-primary transition-colors flex flex-col gap-2"
        >
          <Phone className="w-5 h-5 text-light-primary" aria-hidden="true" />
          <h2 className="font-title text-sm font-semibold text-slate-heading">Call / WhatsApp</h2>
          <p className="font-label text-sm font-semibold text-light-primary tabular-nums">
            {PHONE_DISPLAY}
          </p>
        </a>

        <a
          href={`mailto:${EMAIL_ADDRESS}`}
          className="p-5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm hover:border-light-primary transition-colors flex flex-col gap-2"
        >
          <Mail className="w-5 h-5 text-light-primary" aria-hidden="true" />
          <h2 className="font-title text-sm font-semibold text-slate-heading">Email Desk</h2>
          <p className="font-body text-sm text-light-primary truncate">
            {EMAIL_ADDRESS}
          </p>
        </a>
      </section>

      <QuoteSection preselectedService={preselectedService} />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8">
        <div className="p-5 sm:p-6 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <h2 className="font-title text-base font-semibold text-slate-heading">
              Need an immediate reply?
            </h2>
            <p className="font-body text-sm text-light-on-surface-variant">
              Message our Heidelberg sales desk directly on WhatsApp for same-day stock checks.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl('Hi BWGL Group, I have a question about BoniClean supplies or commercial cleaning.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-whatsapp-green text-on-whatsapp font-label text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>

      <ShippingEstimator cartSubtotal={cartSubtotal} />
    </div>
  );
}
