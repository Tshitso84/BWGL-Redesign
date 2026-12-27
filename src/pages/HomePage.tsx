import { BestsellersGrid } from '../components/BestsellersGrid';
import { CaseStudies } from '../components/CaseStudies';
import { HeroFunnels } from '../components/HeroFunnels';
import { ShippingEstimator } from '../components/ShippingEstimator';
import { TrustStrip } from '../components/TrustStrip';
import { PRODUCTS } from '../data/catalog';
import type { AppRoute } from '../hooks/useRoute';
import type { PackSize, Product } from '../types/store';

interface HomePageProps {
  cartSubtotal: number;
  onNavigate: (route: AppRoute) => void;
  onAddToCart: (product: Product, size: PackSize, autoRestock: boolean) => void;
  onInspectProduct: (product: Product, size: PackSize) => void;
}

export function HomePage({
  cartSubtotal,
  onNavigate,
  onAddToCart,
  onInspectProduct,
}: HomePageProps) {
  return (
    <div className="flex flex-col gap-12 sm:gap-16 pb-20">
      <HeroFunnels onNavigate={onNavigate} />
      <TrustStrip />
      <BestsellersGrid
        products={PRODUCTS}
        onAddToCart={onAddToCart}
        onInspectProduct={onInspectProduct}
      />
      <ShippingEstimator cartSubtotal={cartSubtotal} />
      <CaseStudies />
    </div>
  );
}
