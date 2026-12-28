import { useState } from 'react';
import { Building2, Leaf, Store } from 'lucide-react';
import heroBgImage from '../assets/images/hero_bwgl_bg_1798387920485.jpg';
import { routeToHref, type AppRoute } from '../hooks/useRoute';

interface HeroFunnelsProps {
  onNavigate: (route: AppRoute) => void;
}

const HERO_BG_IMAGE = heroBgImage;

export function HeroFunnels({ onNavigate }: HeroFunnelsProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="funnels"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#0A261C] via-[#0F3D2D] to-[#1A513E]"
    >
      {/* Background Photography */}
      {!imgFailed && (
        <img
          src={HERO_BG_IMAGE}
          alt="Spotless sunlit South African corporate lobby maintained by BWGL Group"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      )}

      {/* Measured Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#082118]/92 via-[#0A2B1F]/76 to-[#0A2B1F]/38"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#082118]/75 via-transparent to-[#082118]/25"
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 pt-12 sm:pt-16 pb-10 sm:pb-14 flex flex-col gap-8 sm:gap-12">
        <div className="max-w-3xl flex flex-col gap-4">
          <p className="font-label text-xs sm:text-sm font-semibold tracking-wide text-[#FFCFAB] flex flex-wrap items-center gap-2">
            <span>Proudly South African Manufacturing</span>
            <span aria-hidden="true" className="text-[#FFCFAB]/60">·</span>
            <span>Heidelberg, Gauteng</span>
          </p>

          <h1 className="font-headline text-[clamp(2rem,4vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.02em] text-white [text-wrap:balance]">
            Cleaner Spaces. Eco-Friendly Formulations. Built for Repeat Performance.
          </h1>

          <p className="font-body text-base sm:text-[17px] leading-relaxed text-[#EEF5F1] max-w-[62ch]">
            Direct-from-factory BoniClean concentrates, SLA-backed commercial contract cleaning, and a R750 reseller empowerment program—delivered nationwide via Courier or PAXI.
          </p>
        </div>

        {/* Three Distinct Entry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {/* Card A: Commercial & Public-Sector Contracts */}
          <article className="h-full flex flex-col justify-between gap-6 p-6 rounded-xl bg-light-surface-container-lowest/95 backdrop-blur-md border border-white/70 dark:border-light-outline-variant/80 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200">
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-light-surface-container-low text-light-primary">
                <Building2 className="w-5 h-5" aria-hidden="true" />
              </span>
              <h2 className="font-title text-lg font-semibold text-slate-heading leading-snug">
                Commercial &amp; Public-Sector Contracts
              </h2>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-variant">
                SLA-backed cleaning &amp; hygiene for offices, retail, and facilities.
              </p>
            </div>
            <div>
              <a
                href={routeToHref('/commercial')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/commercial');
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary shadow-sm hover:bg-botanical-teal transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                Request Site Walk / Quote
              </a>
            </div>
          </article>

          {/* Card B: Shop Cleaning Supplies (BoniClean) */}
          <article className="h-full flex flex-col justify-between gap-6 p-6 rounded-xl bg-light-surface-container-lowest/95 backdrop-blur-md border border-white/70 dark:border-light-outline-variant/80 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200">
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-light-surface-container-low text-light-primary">
                <Leaf className="w-5 h-5" aria-hidden="true" />
              </span>
              <h2 className="font-title text-lg font-semibold text-slate-heading leading-snug">
                Shop Cleaning Supplies (BoniClean)
              </h2>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-variant">
                Direct retail &amp; 5L bulk refills with nationwide delivery.
              </p>
            </div>
            <div>
              <a
                href={routeToHref('/shop')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/shop');
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full px-5 py-2.5 rounded-full bg-light-surface-container-lowest text-slate-heading border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                Shop BoniClean
              </a>
            </div>
          </article>

          {/* Card C: Become a Distributor */}
          <article className="h-full flex flex-col justify-between gap-6 p-6 rounded-xl bg-light-surface-container-lowest/95 backdrop-blur-md border border-white/70 dark:border-light-outline-variant/80 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200">
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-amber-gold-container text-on-amber-gold-container">
                <Store className="w-5 h-5" aria-hidden="true" />
              </span>
              <h2 className="font-title text-lg font-semibold text-slate-heading leading-snug">
                Become a Distributor
              </h2>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-variant">
                Start earning with our R750 starter pack and repeat-demand products.
              </p>
            </div>
            <div>
              <a
                href={routeToHref('/distributors')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/distributors');
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full px-5 py-2.5 rounded-full bg-light-surface-container-lowest text-slate-heading border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                View Distributor ROI
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
