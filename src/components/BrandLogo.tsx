import { useId } from 'react';

interface BrandMarkProps {
  className?: string;
}

/**
 * Redesigned BWGL Group emblem: botanical-green sun arch with contoured mountain
 * ridges and an amber-gold horizon bar, built with transparent SVG cutouts so it
 * adapts cleanly to both light and dark surfaces.
 */
export function BrandMark({ className = 'w-9 h-9' }: BrandMarkProps) {
  const maskId = useId();

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <mask id={maskId}>
          <rect width="48" height="48" fill="white" />
          {/* Main mountain silhouette carved cleanly from the sun arch */}
          <path
            d="M 5 33 L 13.5 22.5 C 14.8 20.9 16.8 21.1 18.2 22.4 L 20.2 24.3 L 24.6 16.2 C 25.4 14.8 27.1 14.8 28.0 16.1 L 32.8 23.4 L 35.4 20.6 C 36.6 19.3 38.4 19.5 39.5 20.8 L 43 33 Z"
            fill="black"
          />
          {/* Flowing ridge contour lines inside the central & side peaks */}
          <path
            d="M 26.2 15.8 C 25.2 21.5 23.2 26.8 21.2 32.5"
            stroke="white"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
          <path
            d="M 29.4 18.8 C 28.6 23.8 27.4 28.2 26.2 32.5"
            stroke="white"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M 32.2 22.6 C 31.8 26.2 31.2 29.4 30.6 32.5"
            stroke="white"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M 16.2 22.2 C 14.8 25.8 13.4 29.2 12.2 32.5"
            stroke="white"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M 37.2 21.2 C 36.5 25.2 35.8 29.0 35.2 32.5"
            stroke="white"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </mask>
      </defs>

      {/* Sun Arch (Botanical Primary) */}
      <path
        d="M 5 32.5 A 19 19 0 0 1 43 32.5 Z"
        className="fill-light-primary"
        mask={`url(#${maskId})`}
      />

      {/* Horizon Bar (Amber Gold Accent) */}
      <rect
        x="5"
        y="35.5"
        width="38"
        height="4.5"
        rx="2.25"
        className="fill-amber-gold"
      />
    </svg>
  );
}

interface BrandLockupProps {
  showTagline?: boolean;
  size?: 'sm' | 'md';
}

export function BrandLockup({
  showTagline = false,
  size = 'sm',
}: BrandLockupProps) {
  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap">
      <BrandMark className={size === 'md' ? 'w-11 h-11 shrink-0' : 'w-9 h-9 shrink-0'} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-headline font-bold text-slate-heading tracking-tight ${
            size === 'md' ? 'text-xl' : 'text-lg'
          }`}
        >
          BWGL Group
        </span>
        {showTagline && (
          <span className="font-label text-[11px] font-semibold tracking-wide text-light-primary mt-1">
            The Future · Clean &amp; Eco
          </span>
        )}
      </span>
    </span>
  );
}
