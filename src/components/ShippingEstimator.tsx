import { useState, type FormEvent } from 'react';
import { MapPin } from 'lucide-react';
import {
  FREE_DELIVERY_THRESHOLD,
  estimateDelivery,
  formatZar,
} from '../data/catalog';
import type { DeliveryEstimate } from '../types/store';

interface ShippingEstimatorProps {
  cartSubtotal: number;
}

export function ShippingEstimator({ cartSubtotal }: ShippingEstimatorProps) {
  const [postalInput, setPostalInput] = useState('1441');
  const [error, setError] = useState('');
  const [estimate, setEstimate] = useState<DeliveryEstimate>(() => {
    return (
      estimateDelivery('1441') ?? {
        postalCode: '1441',
        region: 'Gauteng (Heidelberg / JHB / Ekurhuleni)',
        paxiPrice: 59.95,
        paxiDays: '3–5d',
        courierPrice: 95.0,
        courierDays: '1–2d',
        nearestPepHub: 'PEP Stores Heidelberg / Greater JHB Hub',
      }
    );
  });

  const qualifiesFree = cartSubtotal >= FREE_DELIVERY_THRESHOLD;

  const handleCheck = (e: FormEvent) => {
    e.preventDefault();
    const result = estimateDelivery(postalInput);
    if (!result) {
      setError('Enter a valid 4-digit South African postal code (e.g. 1441, 8001, 4001).');
      return;
    }
    setError('');
    setEstimate(result);
  };

  return (
    <section aria-label="Delivery and PAXI fee estimator" className="max-w-7xl mx-auto w-full px-4 sm:px-8">
      <div className="p-5 sm:p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
        <div className="lg:col-span-4 flex flex-col gap-1">
          <h2 className="font-title text-lg font-semibold text-slate-heading">
            Delivery &amp; PAXI Fee Estimator
          </h2>
          <p className="font-body text-sm text-light-on-surface-variant">
            Preview Courier Door-to-Door vs. PEP Stores PAXI collection before checkout.
          </p>
          <p className="font-label text-xs font-medium text-light-primary pt-0.5">
            {estimate.region}
            {qualifiesFree ? ' · Your cart qualifies for free delivery' : ''}
          </p>
        </div>

        <form onSubmit={handleCheck} className="lg:col-span-3 flex flex-col gap-1.5">
          <div className="flex items-stretch gap-2">
            <div className="relative flex-1 flex items-center">
              <MapPin
                className="w-[18px] h-[18px] absolute left-3 text-light-on-surface-variant pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={postalInput}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '').slice(0, 4);
                  setPostalInput(val);
                  if (error) setError('');
                }}
                aria-label="South African postal code"
                placeholder="1441"
                className="min-h-[44px] w-full pl-9 pr-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-mono text-sm tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-botanical-teal transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              Check
            </button>
          </div>
          {error && (
            <p className="font-body text-xs text-light-error" role="alert">
              {error}
            </p>
          )}
        </form>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-0.5">
            <span className="font-label text-xs font-semibold text-light-on-surface-variant">
              PAXI (PEP Stores)
            </span>
            <span className="font-title text-base font-semibold text-slate-heading tabular-nums">
              {qualifiesFree ? 'Free' : formatZar(estimate.paxiPrice)} · {estimate.paxiDays}
            </span>
            <span className="font-body text-xs text-light-on-surface-variant truncate">
              {estimate.nearestPepHub}
            </span>
          </div>

          <div className="p-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-0.5">
            <span className="font-label text-xs font-semibold text-light-on-surface-variant">
              Courier Door-to-Door
            </span>
            <span className="font-title text-base font-semibold text-slate-heading tabular-nums">
              {qualifiesFree ? 'Free' : formatZar(estimate.courierPrice)} · {estimate.courierDays}
            </span>
            <span className="font-body text-xs text-light-on-surface-variant">
              Free over {formatZar(FREE_DELIVERY_THRESHOLD)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
