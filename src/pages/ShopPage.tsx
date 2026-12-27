import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { BestsellersGrid } from '../components/BestsellersGrid';
import { PageHeader } from '../components/PageHeader';
import { ShippingEstimator } from '../components/ShippingEstimator';
import { PRODUCTS } from '../data/catalog';
import type { AppRoute } from '../hooks/useRoute';
import type { PackSize, Product } from '../types/store';

interface ShopPageProps {
  cartSubtotal: number;
  onNavigate: (route: AppRoute) => void;
  onAddToCart: (product: Product, size: PackSize, autoRestock: boolean) => void;
  onInspectProduct: (product: Product, size: PackSize) => void;
}

const CATEGORIES = [
  'All Products',
  'Kitchen Hygiene',
  'Floor & Heavy Duty',
  'Disinfection',
  'All-Surface Care',
];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'savings-desc';

export function ShopPage({
  cartSubtotal,
  onNavigate,
  onAddToCart,
  onInspectProduct,
}: ShopPageProps) {
  const [activeCategory, setActiveCategory] = useState('All Products');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [filterText, setFilterText] = useState('');

  const filteredProducts = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat =
        activeCategory === 'All Products' || p.category === activeCategory;
      const matchText =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.scent.toLowerCase().includes(q) ||
        p.useCases.some((u) => u.includes(q));
      return matchCat && matchText;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.variants['5L'].price - b.variants['5L'].price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.variants['5L'].price - a.variants['5L'].price);
    }
    if (sortBy === 'savings-desc') {
      return [...list].sort(
        (a, b) => (b.variants['5L'].discountPct ?? 0) - (a.variants['5L'].discountPct ?? 0)
      );
    }
    return list;
  }, [activeCategory, filterText, sortBy]);

  return (
    <div className="flex flex-col gap-10 sm:gap-12 pb-20">
      <PageHeader
        kicker="Direct-from-Factory Formulations · Heidelberg, Gauteng"
        title="Shop BoniClean Supplies"
        subtitle="Compare unit costs across 750ml, 1L, and 5L bulk refill packs. Free Courier or PEP Stores PAXI delivery on orders over R650."
        currentLabel="Shop Supplies"
        onNavigate={onNavigate}
      />

      {/* Filter & Sort Toolbar */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-8 flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-light-surface-container-low border border-light-outline-variant/70 w-fit"
            role="tablist"
            aria-label="Filter products by category"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 rounded-lg font-label text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                      : 'text-light-on-surface-variant hover:text-slate-heading'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Filter by product or use..."
                aria-label="Filter products"
                className="min-h-[40px] w-full sm:w-56 pl-9 pr-3 py-1.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-sm text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="min-h-[40px] px-3 py-1.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-sm font-label font-medium text-slate-heading focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">5L Price: Low to High</option>
              <option value="price-desc">5L Price: High to Low</option>
              <option value="savings-desc">Biggest 5L Savings</option>
            </select>
          </div>
        </div>
      </section>

      {filteredProducts.length === 0 ? (
        <section className="max-w-7xl mx-auto w-full px-4 sm:px-8">
          <div className="p-10 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant text-center flex flex-col items-center gap-3">
            <p className="font-title text-base font-semibold text-slate-heading">
              No matching BoniClean products
            </p>
            <p className="font-body text-sm text-light-on-surface-variant">
              Try clearing your filter or selecting All Products.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All Products');
                setFilterText('');
              }}
              className="mt-1 inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold"
            >
              Reset Filters
            </button>
          </div>
        </section>
      ) : (
        <BestsellersGrid
          products={filteredProducts}
          onAddToCart={onAddToCart}
          onInspectProduct={onInspectProduct}
        />
      )}

      <ShippingEstimator cartSubtotal={cartSubtotal} />
    </div>
  );
}
