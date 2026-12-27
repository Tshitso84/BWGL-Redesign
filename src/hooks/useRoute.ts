import { useCallback, useEffect, useState } from 'react';

export type AppRoute =
  | '/'
  | '/shop'
  | '/commercial'
  | '/distributors'
  | '/about'
  | '/contact';

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/shop',
  '/commercial',
  '/distributors',
  '/about',
  '/contact',
];

function parseHashRoute(): AppRoute {
  const raw = window.location.hash.replace(/^#/, '');
  const path = raw.split('?')[0] || '/';
  if (VALID_ROUTES.includes(path as AppRoute)) {
    return path as AppRoute;
  }
  return '/';
}

export function useRoute() {
  const [route, setRoute] = useState<AppRoute>(parseHashRoute);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const targetHash = nextRoute === '/' ? '#/' : `#${nextRoute}`;
    if (window.location.hash === targetHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = targetHash;
  }, []);

  return { route, navigate };
}

export function routeToHref(route: AppRoute): string {
  return route === '/' ? '#/' : `#${route}`;
}
