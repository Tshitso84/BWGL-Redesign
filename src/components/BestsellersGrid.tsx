import { useState } from 'react';
import { Check, Leaf, RefreshCw, ShoppingCart } from 'lucide-react';
import { PACK_SIZES, formatZar } from '../data/catalog';
import type { PackSize, Product } from '../types/store';

interface BestsellersGridProps {
  products: Product[];
  onAddToCart: (product: Product, size: PackSize, autoRestock: boolean) => void;
  onInspectProduct: (product: Product, initialSize: PackSize) => void;
}

export function BestsellersGrid({
  products,
  onAddToCart,
  onInspectProduct,
}: BestsellersGridProps) {
  const [selectedSizes, setSelectedSizes] = useState<Record<string, PackSize>>(() =>
    Object.fromEntries(products.map((p) => [p.id, '5L' as PackSize]))
  );
  const [addedFeedback, setAddedFeedback] = useState<Record<string, boolean>>({});
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const handleSizeChange = (productId: string, size: PackSize) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const handleAdd = (product: Product) => {
    const size = selectedSizes[product.id] ?? '5L';
    onAddToCart(product, size, false);
    setAddedFeedback((prev) => ({ ...prev, [product.id]: true }));
    window.setTimeout(() => {
      setAddedFeedback((prev) => ({ ...prev, [product.id]: false }));
    }, 1200);
  };

  return (
    <section id="bestsellers" className="max-w-7xl mx-auto w-full px-4 sm:px-8 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-2xl sm:text-4xl font-bold tracking-tight text-slate-heading">
            Bestsellers &amp; Bulk Replenishment
          </h2>
          <p className="font-body text-sm sm:text-base text-light-on-surface-variant">
            BoniClean by BWGL Group · Compare unit costs across 750ml, 1L, and 5L refills
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
        {products.map((product) => {
          const activeSize = selectedSizes[product.id] ?? '5L';
          const variant = product.variants[activeSize];
          const isAdded = Boolean(addedFeedback[product.id]);
          const hasImgErr = Boolean(imageErrors[product.id]);
          const pricePerLitre = variant.price / variant.litres;

          return (
            <article
              key={product.id}
              className="h-full flex flex-col justify-between gap-4 p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => onInspectProduct(product, activeSize)}
                  aria-label={`View details for ${product.name}`}
                  className="group relative rounded-lg overflow-hidden bg-light-surface-container-low aspect-square w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  {!hasImgErr ? (
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImageErrors((prev) => ({ ...prev, [product.id]: true }))
                      }
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 bg-gradient-to-br from-light-surface-container-low to-light-surface-variant text-light-primary">
                      <Leaf className="w-10 h-10" aria-hidden="true" />
                      <span className="font-title text-sm font-semibold text-center text-slate-heading">
                        {product.name}
                      </span>
                    </div>
                  )}
                </button>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2 text-xs text-light-primary font-label font-semibold">
                    <span>{product.category}</span>
                    <span className="font-mono text-[11px] font-medium text-on-amber-gold-container tabular-nums">
                      {formatZar(Math.round(pricePerLitre))}/L
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product, activeSize)}
                    className="text-left font-title text-base font-semibold text-slate-heading hover:text-light-primary transition-colors leading-snug"
                  >
                    {product.name}
                  </button>
                  <p className="font-mono text-[11px] font-medium text-on-amber-gold-container tabular-nums min-h-[16px]">
                    {variant.savingsNote}
                  </p>
                </div>

                {/* Interactive Pack Size Segmented Control */}
                <div
                  className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-light-surface-container-low border border-light-outline-variant/60"
                  role="group"
                  aria-label={`Pack size for ${product.name}`}
                >
                  {PACK_SIZES.map((size) => {
                    const isSelected = activeSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => handleSizeChange(product.id, size)}
                        aria-pressed={isSelected}
                        className={`py-1.5 px-2 rounded-md font-label text-xs font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                          isSelected
                            ? 'bg-light-primary text-light-on-primary shadow-sm'
                            : 'text-light-on-surface-variant hover:text-slate-heading hover:bg-light-surface-container-lowest/70'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-1 mt-auto">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-headline text-2xl font-bold text-slate-heading tabular-nums">
                    {formatZar(variant.price)}
                  </span>
                  <span className="inline-flex items-center gap-1 font-label text-xs font-medium text-light-on-surface-variant">
                    <RefreshCw className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                    Restock {product.restockDays}d
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleAdd(product)}
                  className={`inline-flex items-center justify-center gap-2 min-h-[44px] w-full px-4 py-2 rounded-full shadow-sm transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
                    isAdded
                      ? 'bg-botanical-teal text-light-on-primary'
                      : 'bg-light-primary text-light-on-primary hover:bg-botanical-teal'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-[18px] h-[18px]" aria-hidden="true" />
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-[18px] h-[18px]" aria-hidden="true" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
