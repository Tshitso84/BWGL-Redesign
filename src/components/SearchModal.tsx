import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PRODUCTS, formatZar } from '../data/catalog';
import type { PackSize, Product } from '../types/store';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product, size: PackSize) => void;
}

export function SearchModal({ open, onClose, onSelectProduct }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.scent.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.useCases.some((u) => u.includes(q))
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search BoniClean products"
    >
      <button
        type="button"
        aria-label="Close search"
        onClick={onClose}
        className="fixed inset-0 bg-[#0F172A]/50 dark:bg-black/65 backdrop-blur-[2px] cursor-default"
      />

      <div className="relative z-10 w-full max-w-xl rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-light-outline-variant flex items-center gap-3">
          <Search className="w-5 h-5 text-light-on-surface-variant shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search BoniClean (e.g. Pine Gel, bleach, kitchen, 5L)..."
            className="flex-1 bg-transparent text-sm text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none min-h-[38px]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search dialog"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-light-surface-container-low text-slate-heading"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 flex flex-col gap-1">
          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-light-on-surface-variant">
              No BoniClean products matched “{query}”. Try “dishwashing”, “floors”, or “bleach”.
            </p>
          ) : (
            results.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  onSelectProduct(product, '5L');
                  onClose();
                }}
                className="w-full p-2.5 rounded-xl flex items-center gap-3.5 text-left hover:bg-light-surface-container-low transition-colors"
              >
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-lg object-cover bg-light-surface-container-low shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-title text-sm font-semibold text-slate-heading truncate">
                    {product.name}
                  </p>
                  <p className="font-body text-xs text-light-on-surface-variant truncate">
                    {product.category} · {product.scent} · 750ml / 1L / 5L
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-light-primary tabular-nums shrink-0">
                  from {formatZar(product.variants['750ml'].price)}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
