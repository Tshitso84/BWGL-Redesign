import { ChevronRight } from 'lucide-react';
import { routeToHref, type AppRoute } from '../hooks/useRoute';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  kicker?: string;
  currentLabel: string;
  onNavigate: (route: AppRoute) => void;
}

export function PageHeader({
  title,
  subtitle,
  kicker,
  currentLabel,
  onNavigate,
}: PageHeaderProps) {
  return (
    <section className="bg-light-surface-container-low border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-9 sm:py-12 flex flex-col gap-4">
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
