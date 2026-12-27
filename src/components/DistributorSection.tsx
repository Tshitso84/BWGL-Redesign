import { useState } from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import {
  DISTRIBUTOR_PACK_ITEMS,
  buildWhatsAppUrl,
  formatZar,
} from '../data/catalog';

interface DistributorSectionProps {
  onAddStarterPack: () => void;
}

const STARTER_COST = 750;
const BASE_RETAIL_VALUE = 887;

export function DistributorSection({ onAddStarterPack }: DistributorSectionProps) {
  const [packsPerMonth, setPacksPerMonth] = useState(6);
  const [markupPct, setMarkupPct] = useState(35);

  const unitResale = Math.round(STARTER_COST * (1 + markupPct / 100));
  const unitProfit = unitResale - STARTER_COST;
  const monthlySpend = packsPerMonth * STARTER_COST;
  const monthlyRevenue = packsPerMonth * unitResale;
  const monthlyProfit = monthlyRevenue - monthlySpend;

  const whatsappMessage = `Hi BWGL Group, I'd like to order the R750 BoniClean Distributor Starter Pack (estimating ${packsPerMonth} packs/month at ${markupPct}% markup).`;

  return (
    <section
      id="distributor"
      aria-labelledby="distributor-heading"
      className="max-w-7xl mx-auto w-full px-4 sm:px-8"
    >
      <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left: Starter Pack Breakdown */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3">
            <p className="font-label text-xs font-semibold text-on-amber-gold-container">
              Reseller Empowerment Program · Nationwide PAXI Dispatch
            </p>
            <h2
              id="distributor-heading"
              className="font-headline text-2xl sm:text-3xl font-bold tracking-tight text-slate-heading [text-wrap:balance]"
            >
              Start Selling with the R750 Starter Pack
            </h2>
            <p className="font-body text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
              Factory-direct wholesale bundle with {formatZar(BASE_RETAIL_VALUE)} suggested retail value across our four highest-turnover BoniClean lines. No ongoing franchise fees or minimum monthly quotas.
            </p>
          </div>

          <ul className="flex flex-col divide-y divide-light-outline-variant border-y border-light-outline-variant">
            {DISTRIBUTOR_PACK_ITEMS.map((item) => (
              <li
                key={item.name}
                className="py-3 flex items-center justify-between gap-4 text-sm"
              >
                <span className="flex items-center gap-2.5 text-slate-heading font-medium">
                  <Check className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                  <span>{item.name}</span>
                </span>
                <span className="font-mono text-xs text-light-on-surface-variant tabular-nums shrink-0">
                  {item.units}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={onAddStarterPack}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary shadow-sm hover:bg-botanical-teal transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              <span>Apply &amp; Reserve R750 Pack</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-light-surface-container-lowest text-slate-heading border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-whatsapp-green" aria-hidden="true" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right: Interactive Margin Calculator */}
        <div className="lg:col-span-6 p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h3 className="font-title text-lg font-semibold text-slate-heading">
              Distributor Margin Calculator
            </h3>
            <p className="font-body text-sm text-light-on-surface-variant">
              Adjust your monthly starter-pack turnover and retail markup to estimate net profit.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="packs-slider" className="font-label font-semibold text-slate-heading">
                  Starter Packs Sold / Month
                </label>
                <span className="font-mono text-sm font-semibold text-light-primary tabular-nums">
                  {packsPerMonth} {packsPerMonth === 1 ? 'pack' : 'packs'}
                </span>
              </div>
              <input
                id="packs-slider"
                type="range"
                min={1}
                max={30}
                value={packsPerMonth}
                onChange={(e) => setPacksPerMonth(Number(e.target.value))}
                className="w-full accent-light-primary cursor-pointer h-2 rounded-lg bg-light-surface-variant"
              />
              <div className="flex justify-between font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                <span>1 pack</span>
                <span>15 packs</span>
                <span>30 packs</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="markup-slider" className="font-label font-semibold text-slate-heading">
                  Your Retail Markup
                </label>
                <span className="font-mono text-sm font-semibold text-on-amber-gold-container tabular-nums">
                  {markupPct}% ({formatZar(unitProfit)}/pack)
                </span>
              </div>
              <input
                id="markup-slider"
                type="range"
                min={15}
                max={65}
                step={5}
                value={markupPct}
                onChange={(e) => setMarkupPct(Number(e.target.value))}
                className="w-full accent-amber-gold cursor-pointer h-2 rounded-lg bg-amber-gold-container"
              />
              <div className="flex justify-between font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                <span>15%</span>
                <span>40%</span>
                <span>65%</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-light-outline-variant">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-xs text-light-on-surface-variant">Stock Cost</span>
              <span className="font-headline text-lg sm:text-xl font-bold text-slate-heading tabular-nums">
                {formatZar(monthlySpend)}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-xs text-light-on-surface-variant">Gross Sales</span>
              <span className="font-headline text-lg sm:text-xl font-bold text-slate-heading tabular-nums">
                {formatZar(monthlyRevenue)}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-xs text-light-primary font-semibold">Est. Profit</span>
              <span className="font-headline text-lg sm:text-xl font-bold text-light-primary tabular-nums">
                {formatZar(monthlyProfit)}
              </span>
            </div>
          </div>

          <p className="font-body text-xs text-light-on-surface-variant">
            Projected figures exclude delivery costs and reflect reseller pricing at {formatZar(STARTER_COST)} wholesale per pack (reselling at {formatZar(unitResale)}).
          </p>
        </div>
      </div>
    </section>
  );
}
