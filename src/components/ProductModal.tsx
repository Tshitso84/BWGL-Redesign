import { useEffect, useState } from 'react';
import { Check, Leaf, RefreshCw, ShoppingCart, X } from 'lucide-react';
import { PACK_SIZES, formatZar } from '../data/catalog';
import type { PackSize, Product } from '../types/store';

interface ProductModalProps {
  product: Product | null;
  initialSize: PackSize;
  onClose: () => void;
  onAddToCart: (product: Product, size: PackSize, autoRestock: boolean) => void;
}

export function ProductModal({
  product,
  initialSize,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [size, setSize] = useState<PackSize>(initialSize);
  const [autoRestock, setAutoRestock] = useState(false);
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    setSize(initialSize);
    setAutoRestock(false);
    setImgErr(false);
  }, [product, initialSize]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const variant = product.variants[size];
  const pricePerLitre = variant.price / variant.litres;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <button
        type="button"
        aria-label="Close product details"
        onClick={onClose}
        className="fixed inset-0 bg-[#0F172A]/55 dark:bg-black/70 backdrop-blur-[2px] cursor-default"
      />

      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl grid grid-cols-1 md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3.5 right-3.5 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant text-slate-heading hover:bg-light-surface-container-low"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image */}
        <div className="bg-light-surface-container-low aspect-square md:aspect-auto md:min-h-full relative overflow-hidden">
          {!imgErr ? (
            <img
              src={product.image}
              alt={product.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgErr(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full min-h-[280px] flex flex-col items-center justify-center gap-2 text-light-primary p-6">
              <Leaf className="w-12 h-12" />
              <span className="font-title text-base font-semibold text-slate-heading text-center">
                {product.name}
              </span>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <p className="font-label text-xs font-semibold text-light-primary">
              {product.category} · {product.scent}
            </p>
            <h2 className="font-headline text-2xl font-bold text-slate-heading leading-tight">
              {product.name}
            </h2>
            <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
              {product.shortDesc}
            </p>

            <div className="pt-1 flex flex-col gap-2">
              <span className="font-label text-xs font-semibold text-slate-heading">
                Select Pack Size
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-lg bg-light-surface-container-low border border-light-outline-variant/60">
                {PACK_SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`py-2 rounded-md font-label text-xs font-semibold transition-colors ${
                      size === s
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'text-light-on-surface-variant hover:text-slate-heading'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p className="font-mono text-xs text-on-amber-gold-container tabular-nums">
                {variant.savingsNote} ({formatZar(Math.round(pricePerLitre))}/L)
              </p>
            </div>

            <div className="pt-2 border-t border-light-outline-variant/70 flex flex-col gap-1.5 text-xs text-light-on-surface-variant">
              <p>
                <strong className="text-slate-heading">Dilution:</strong> {product.dilutionRatio}
              </p>
              <ul className="flex flex-col gap-1 pt-1">
                {product.ecoHighlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-light-primary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-heading cursor-pointer">
              <input
                type="checkbox"
                checked={autoRestock}
                onChange={(e) => setAutoRestock(e.target.checked)}
                className="rounded border-light-outline-variant accent-light-primary"
              />
              <RefreshCw className="w-3.5 h-3.5 text-light-primary" />
              <span>Include {product.restockDays}-day auto-restock reminder</span>
            </label>

            <div className="flex items-center gap-3">
              <span className="font-headline text-2xl font-bold text-slate-heading tabular-nums shrink-0">
                {formatZar(variant.price)}
              </span>
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, size, autoRestock);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-botanical-teal transition-colors"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add {size} to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
