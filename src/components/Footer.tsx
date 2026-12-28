import { Mail, Phone } from 'lucide-react';
import { BrandLockup } from './BrandLogo';
import { EMAIL_ADDRESS, PAYMENT_METHODS, PHONE_DISPLAY } from '../data/catalog';
import { routeToHref, type AppRoute } from '../hooks/useRoute';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer id="footer" className="bg-light-surface-container-low border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <a
            href={routeToHref('/')}
            onClick={(e) => handleLink(e, '/')}
            className="w-fit rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <BrandLockup showTagline size="md" />
          </a>
          <p className="font-body text-sm leading-relaxed text-light-on-surface-variant max-w-sm">
            Merz Street, Heidelberg, Gauteng 1441. Quotes answered within 4 business hours (Mon–Fri 08:00–17:00).
          </p>
          <div className="flex flex-col gap-1.5 pt-1">
            <a
              href="tel:0823076510"
              className="inline-flex items-center gap-2 font-label text-sm font-semibold text-light-primary hover:underline tabular-nums w-fit"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              className="inline-flex items-center gap-2 font-body text-sm text-slate-heading hover:text-light-primary hover:underline w-fit"
            >
              <Mail className="w-4 h-4 shrink-0 text-light-primary" aria-hidden="true" />
              {EMAIL_ADDRESS}
            </a>
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2">
          <span className="font-label text-xs font-semibold text-slate-heading">BoniClean</span>
          <a href={routeToHref('/shop')} onClick={(e) => handleLink(e, '/shop')} className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors w-fit">
            5L Bulk Refills
          </a>
          <a href={routeToHref('/shop')} onClick={(e) => handleLink(e, '/shop')} className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors w-fit">
            Household Bundles
          </a>
          <a href={routeToHref('/shop')} onClick={(e) => handleLink(e, '/shop')} className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors w-fit">
            Auto-Restock
          </a>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2">
          <span className="font-label text-xs font-semibold text-slate-heading">Commercial</span>
          <a href={routeToHref('/commercial')} onClick={(e) => handleLink(e, '/commercial')} className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors w-fit">
            Office &amp; Retail
          </a>
          <a href={routeToHref('/about')} onClick={(e) => handleLink(e, '/about')} className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors w-fit">
            SLA &amp; Compliance
          </a>
          <a href={routeToHref('/contact')} onClick={(e) => handleLink(e, '/contact')} className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors w-fit">
            Request Site Walk
          </a>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2">
          <span className="font-label text-xs font-semibold text-slate-heading">Distributors</span>
          <a href={routeToHref('/distributors')} onClick={(e) => handleLink(e, '/distributors')} className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors w-fit">
            R750 Starter Pack
          </a>
          <a href={routeToHref('/distributors')} onClick={(e) => handleLink(e, '/distributors')} className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors w-fit">
            Margin Calculator
          </a>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2">
          <span className="font-label text-xs font-semibold text-slate-heading">Payments</span>
          <p className="font-mono text-xs leading-relaxed text-light-on-surface-variant">
            {PAYMENT_METHODS.join(' · ')}
          </p>
          <p className="font-body text-xs text-light-on-surface-variant pt-4">
            © {new Date().getFullYear()} BWGL Group
          </p>
        </div>
      </div>
    </footer>
  );
}
