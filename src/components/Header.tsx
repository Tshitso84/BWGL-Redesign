import { useState } from 'react';
import { Menu, Moon, Search, ShoppingBag, Sun, X } from 'lucide-react';
import { routeToHref, type AppRoute } from '../hooks/useRoute';
import type { ResolvedTheme } from '../hooks/useTheme';

interface HeaderProps {
  currentRoute: AppRoute;
  cartCount: number;
  resolvedTheme: ResolvedTheme;
  onToggleTheme: () => void;
  onNavigate: (route: AppRoute) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
}

const NAV_LINKS: { route: AppRoute; label: string }[] = [
  { route: '/shop', label: 'Shop Supplies' },
  { route: '/commercial', label: 'Commercial Cleaning' },
  { route: '/distributors', label: 'Become a Distributor' },
  { route: '/about', label: 'About & Compliance' },
  { route: '/contact', label: 'Contact' },
];

export function Header({
  currentRoute,
  cartCount,
  resolvedTheme,
  onToggleTheme,
  onNavigate,
  onOpenSearch,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute
  ) => {
    e.preventDefault();
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  const isDark = resolvedTheme === 'dark';

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest/90 backdrop-blur-md border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href={routeToHref('/')}
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-primary text-light-on-primary font-headline text-base font-bold">
            B
          </span>
          <span className="font-headline text-lg font-bold text-slate-heading tracking-tight">
            BWGL Group
          </span>
        </a>

        {/* Zone 2: Primary Navigation (5 single-line multi-page links) */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={routeToHref(link.route)}
                onClick={(e) => handleLinkClick(e, link.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-8 ${
                  isActive
                    ? 'text-light-primary underline decoration-2'
                    : 'text-slate-heading hover:text-light-primary hover:underline'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme, Search, Cart, Get a Quote */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-slate-heading hover:bg-light-surface-container-low transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            {isDark ? (
              <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search BoniClean products"
            className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-slate-heading hover:bg-light-surface-container-low transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Search className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart drawer, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            className="relative inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-slate-heading hover:bg-light-surface-container-low transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-[11px] font-semibold tabular-nums"
            >
              {cartCount}
            </span>
          </button>

          <a
            href={routeToHref('/contact')}
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hidden sm:inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-full bg-light-primary text-light-on-primary shadow-sm hover:bg-botanical-teal transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
          >
            Get a Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant text-slate-heading hover:bg-light-surface-container-low transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={routeToHref(link.route)}
                onClick={(e) => handleLinkClick(e, link.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 py-2.5 rounded-lg font-label text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-light-surface-container-low text-light-primary'
                    : 'text-slate-heading hover:bg-light-surface-container-low hover:text-light-primary'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href={routeToHref('/contact')}
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="mt-2 inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold"
          >
            Get a Quote
          </a>
        </nav>
      )}
    </header>
  );
}
