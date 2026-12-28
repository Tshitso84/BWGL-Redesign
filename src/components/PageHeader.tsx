import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import headerTextureImage from '../assets/images/page_header_texture_1798399509365.jpg';
import { routeToHref, type AppRoute } from '../hooks/useRoute';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  kicker?: string;
  currentLabel: string;
  onNavigate: (route: AppRoute) => void;
}

const HEADER_TEXTURE_IMAGE = headerTextureImage;

export function PageHeader({
  title,
  subtitle,
  kicker,
  currentLabel,
  onNavigate,
}: PageHeaderProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-light-surface-container-low via-[#EDF3EC] to-light-surface-variant/60 dark:from-[#121714] dark:via-[#161D19] dark:to-[#1C2620] border-b border-light-outline-variant">
      {!imgFailed && (
        <img
          src={HEADER_TEXTURE_IMAGE}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-right opacity-90 dark:opacity-20 dark:invert pointer-events-none select-none"
        />
      )}

      {/* Subtle left-side scrim to keep typography crisp over the texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#F4F8F3]/82 via-[#F4F8F3]/42 to-transparent dark:from-[#101412]/90 dark:via-[#101412]/55 dark:to-transparent pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 py-9 sm:py-12 flex flex-col gap-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-label text-xs font-medium text-light-on-surface-variant">
          <a
            href={routeToHref('/')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-light-primary transition-colors"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-light-outline" aria-hidden="true" />
          <span className="text-slate-heading font-semibold" aria-current="page">
            {currentLabel}
          </span>
        </nav>

        <div className="max-w-3xl flex flex-col gap-2.5">
          {kicker && (
            <p className="font-label text-xs sm:text-sm font-semibold text-on-amber-gold-container">
              {kicker}
            </p>
          )}
          <h1 className="font-headline text-[clamp(1.875rem,3.5vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-slate-heading [text-wrap:balance]">
            {title}
          </h1>
          <p className="font-body text-sm sm:text-base leading-relaxed text-light-on-surface-variant max-w-[65ch]">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
