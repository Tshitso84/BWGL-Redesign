import { Award, ClipboardCheck, Sprout, Star, Truck } from 'lucide-react';

export function TrustStrip() {
  return (
    <section id="trust" aria-label="Trust and compliance credentials" className="max-w-7xl mx-auto w-full px-4 sm:px-8">
      <div className="px-5 sm:px-6 py-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate-heading">
          <Award className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
          <span className="font-label text-xs font-semibold">Proudly South African Member</span>
        </div>
        <div className="flex items-center gap-2 text-slate-heading">
          <Sprout className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
          <span className="font-label text-xs font-semibold">Eco-Friendly Formulations</span>
        </div>
        <div className="flex items-center gap-2 text-slate-heading">
          <ClipboardCheck className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
          <span className="font-label text-xs font-semibold">Verified B2B Supplier</span>
        </div>
        <div className="flex items-center gap-2 text-slate-heading">
          <Truck className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
          <span className="font-label text-xs font-semibold">Nationwide Courier &amp; PAXI Pickup</span>
        </div>
        <div className="flex items-center gap-1.5 text-on-amber-gold-container font-label text-xs font-semibold tabular-nums">
          <Star className="w-4 h-4 fill-amber-gold text-amber-gold shrink-0" aria-hidden="true" />
          <span>4.9/5 Customer Rating</span>
        </div>
      </div>
    </section>
  );
}
