import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Leaf,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  FREE_DELIVERY_THRESHOLD,
  PAYMENT_METHODS,
  PRODUCTS,
  buildWhatsAppUrl,
  formatZar,
} from '../data/catalog';
import type {
  CartItem,
  DeliveryMethod,
  OrderReceipt,
  PackSize,
} from '../types/store';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: PackSize, delta: number) => void;
  onRemoveItem: (productId: string, size: PackSize) => void;
  onToggleRestock: (productId: string, size: PackSize) => void;
  onClearCart: () => void;
}

const PAXI_BASE_FEE = 59.95;
const COURIER_BASE_FEE = 95.0;

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onToggleRestock,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('paxi');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [addressOrHub, setAddressOrHub] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Instant EFT');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open && step === 'confirmed') {
      setStep('cart');
      setReceipt(null);
    }
  }, [open, step]);

  if (!open) return null;

  const enriched = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant = product.variants[item.size];
      return { ...item, product, variant };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = enriched.reduce(
    (sum, entry) => sum + entry.variant.price * entry.quantity,
    0
  );
  const itemCount = enriched.reduce((sum, entry) => sum + entry.quantity, 0);
  const qualifiesFree = subtotal >= FREE_DELIVERY_THRESHOLD;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  const shippingFee =
    enriched.length === 0
      ? 0
      : qualifiesFree
      ? 0
      : deliveryMethod === 'paxi'
      ? PAXI_BASE_FEE
      : COURIER_BASE_FEE;
  const total = subtotal + shippingFee;

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !email.trim() || !addressOrHub.trim()) {
      setFormError('Please fill in all delivery and contact details.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');
    const newReceipt: OrderReceipt = {
      orderNumber: `BWGL-${Math.floor(10000 + Math.random() * 90000)}`,
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      deliveryMethod,
      addressOrHub: addressOrHub.trim(),
      paymentMethod,
      subtotal,
      shippingFee,
      total,
      itemCount,
      placedAt: new Date().toLocaleDateString('en-ZA', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setReceipt(newReceipt);
    setStep('confirmed');
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close cart drawer"
        onClick={onClose}
        className="fixed inset-0 bg-[#0F172A]/50 dark:bg-black/65 backdrop-blur-[2px] cursor-default"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-light-surface-container-lowest h-full shadow-2xl border-l border-light-outline-variant flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-light-outline-variant flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to cart"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-light-surface-container-low text-slate-heading"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-title text-lg font-semibold text-slate-heading">
              {step === 'cart'
                ? `Your Cart (${itemCount})`
                : step === 'checkout'
                ? 'Delivery & Checkout'
                : 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-light-surface-container-low text-slate-heading transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {step === 'confirmed' && receipt ? (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-center gap-5">
            <div className="flex items-center gap-3 text-light-primary">
              <CheckCircle2 className="w-8 h-8 shrink-0" />
              <div>
                <p className="font-title text-lg font-semibold text-slate-heading">
                  Order #{receipt.orderNumber} Confirmed
                </p>
                <p className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                  {receipt.placedAt} · Preparing dispatch
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">Customer</span>
                <span className="font-semibold text-slate-heading">{receipt.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">Method</span>
                <span className="font-semibold text-slate-heading">
                  {receipt.deliveryMethod === 'paxi'
                    ? 'PAXI (PEP Stores)'
                    : 'Courier Door-to-Door'}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-light-on-surface-variant shrink-0">Destination</span>
                <span className="font-medium text-slate-heading text-right">
                  {receipt.addressOrHub}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">Payment</span>
                <span className="font-semibold text-slate-heading">{receipt.paymentMethod}</span>
              </div>
              <div className="pt-2 mt-1 border-t border-light-outline-variant flex justify-between font-bold text-slate-heading tabular-nums">
                <span>Total Due</span>
                <span>{formatZar(receipt.total)}</span>
              </div>
            </div>

            <p className="font-body text-xs text-light-on-surface-variant leading-relaxed">
              We have sent payment instructions and dispatch details to <strong>{receipt.email}</strong>. You can also share your order reference directly on WhatsApp for priority processing.
            </p>

            <div className="flex flex-col gap-2.5">
              <a
                href={buildWhatsAppUrl(
                  `Hi BWGL Group, I placed order #${receipt.orderNumber} (${formatZar(receipt.total)} via ${receipt.paymentMethod}). Delivery: ${receipt.deliveryMethod === 'paxi' ? 'PAXI' : 'Courier'} to ${receipt.addressOrHub}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full px-5 py-2.5 rounded-full bg-whatsapp-green text-on-whatsapp font-label text-sm font-semibold hover:opacity-95"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Share Order on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center min-h-[44px] w-full px-5 py-2.5 rounded-full bg-light-surface-container-low text-slate-heading font-label text-sm font-semibold hover:bg-light-surface-container"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : step === 'checkout' ? (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden" noValidate>
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-light-surface-container-low border border-light-outline-variant/60">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('paxi')}
                  className={`py-2 px-3 rounded-md font-label text-xs font-semibold transition-colors ${
                    deliveryMethod === 'paxi'
                      ? 'bg-light-primary text-light-on-primary shadow-sm'
                      : 'text-light-on-surface-variant hover:text-slate-heading'
                  }`}
                >
                  PAXI · {qualifiesFree ? 'Free' : formatZar(PAXI_BASE_FEE)}
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('courier')}
                  className={`py-2 px-3 rounded-md font-label text-xs font-semibold transition-colors ${
                    deliveryMethod === 'courier'
                      ? 'bg-light-primary text-light-on-primary shadow-sm'
                      : 'text-light-on-surface-variant hover:text-slate-heading'
                  }`}
                >
                  Courier · {qualifiesFree ? 'Free' : formatZar(COURIER_BASE_FEE)}
                </button>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="ck-name" className="font-label text-xs font-semibold text-slate-heading">
                  Full Name *
                </label>
                <input
                  id="ck-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Lerato Khumalo"
                  className="min-h-[42px] px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-sm focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label htmlFor="ck-phone" className="font-label text-xs font-semibold text-slate-heading">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="ck-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="082 000 0000"
                    className="min-h-[42px] px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-sm font-mono tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="ck-email" className="font-label text-xs font-semibold text-slate-heading">
                    Email *
                  </label>
                  <input
                    id="ck-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.co.za"
                    className="min-h-[42px] px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-sm focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="ck-addr" className="font-label text-xs font-semibold text-slate-heading">
                  {deliveryMethod === 'paxi'
                    ? 'Preferred PEP Stores PAXI Point & City *'
                    : 'Street Address & Postal Code *'}
                </label>
                <textarea
                  id="ck-addr"
                  rows={2}
                  value={addressOrHub}
                  onChange={(e) => setAddressOrHub(e.target.value)}
                  placeholder={
                    deliveryMethod === 'paxi'
                      ? 'e.g. PEP Heidelberg Centre (Code P4321)'
                      : 'e.g. 12 Merz Street, Heidelberg, 1441'
                  }
                  className="px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-sm focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none resize-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-slate-heading">
                  Payment Method
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {PAYMENT_METHODS.slice(0, 4).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2 px-3 rounded-lg border text-xs font-label font-semibold transition-colors ${
                        paymentMethod === method
                          ? 'border-light-primary bg-light-surface-container-low text-light-primary'
                          : 'border-light-outline-variant text-light-on-surface-variant hover:text-slate-heading'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              {formError && (
                <p className="font-body text-xs text-light-error" role="alert">
                  {formError}
                </p>
              )}
            </div>

            <div className="p-5 border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-3">
              <div className="flex justify-between text-sm text-light-on-surface-variant tabular-nums">
                <span>Subtotal</span>
                <span>{formatZar(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-light-on-surface-variant tabular-nums">
                <span>Delivery</span>
                <span>{qualifiesFree ? 'Free' : formatZar(shippingFee)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-slate-heading pt-2 border-t border-light-outline-variant tabular-nums">
                <span>Total</span>
                <span>{formatZar(total)}</span>
              </div>
              <button
                type="submit"
                className="min-h-[46px] w-full rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-botanical-teal transition-colors"
              >
                Place Order · {formatZar(total)}
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Free Delivery Progress */}
            {enriched.length > 0 && (
              <div className="px-5 py-3 bg-light-surface-container-low border-b border-light-outline-variant flex flex-col gap-1.5">
                <p className="font-label text-xs font-semibold text-slate-heading tabular-nums">
                  {qualifiesFree
                    ? 'Free Courier & PAXI delivery unlocked!'
                    : `Add ${formatZar(remainingForFree)} more for free Courier & PAXI delivery`}
                </p>
                <div className="w-full h-1.5 rounded-full bg-light-surface-variant overflow-hidden">
                  <div
                    className="h-full bg-light-primary rounded-full transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Cart Item List */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
              {enriched.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-16">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-low text-light-primary">
                    <ShoppingBag className="w-6 h-6" />
                  </span>
                  <h3 className="font-title text-base font-semibold text-slate-heading">
                    Your cart is empty
                  </h3>
                  <p className="font-body text-sm text-light-on-surface-variant max-w-xs">
                    Browse BoniClean 5L refills and everyday bottles to build your delivery order.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-botanical-teal"
                  >
                    Shop BoniClean
                  </button>
                </div>
              ) : (
                enriched.map((entry) => (
                  <div
                    key={`${entry.productId}-${entry.size}`}
                    className="flex gap-3.5 pb-4 border-b border-light-outline-variant/70 last:border-b-0"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-light-surface-container-low shrink-0 flex items-center justify-center">
                      <img
                        src={entry.product.image}
                        alt={entry.product.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                      <Leaf className="w-6 h-6 text-light-primary hidden" />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-title text-sm font-semibold text-slate-heading truncate">
                            {entry.product.name}
                          </h3>
                          <p className="font-mono text-xs text-light-on-surface-variant">
                            {entry.size} · {formatZar(entry.variant.price)} each
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(entry.productId, entry.size)}
                          aria-label={`Remove ${entry.product.name} ${entry.size}`}
                          className="text-light-on-surface-variant hover:text-light-error p-1 transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-light-outline-variant rounded-full">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.productId, entry.size, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 inline-flex items-center justify-center text-slate-heading hover:bg-light-surface-container-low rounded-l-full"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 font-mono text-xs font-semibold tabular-nums text-slate-heading">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.productId, entry.size, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 inline-flex items-center justify-center text-slate-heading hover:bg-light-surface-container-low rounded-r-full"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-title text-sm font-bold text-slate-heading tabular-nums">
                          {formatZar(entry.variant.price * entry.quantity)}
                        </span>
                      </div>

                      <label className="inline-flex items-center gap-1.5 text-xs text-light-on-surface-variant cursor-pointer w-fit">
                        <input
                          type="checkbox"
                          checked={entry.autoRestock}
                          onChange={() => onToggleRestock(entry.productId, entry.size)}
                          className="rounded border-light-outline-variant accent-light-primary"
                        />
                        <span>30-day auto-restock reminder</span>
                      </label>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Actions */}
            {enriched.length > 0 && (
              <div className="p-5 border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-3">
                <div className="flex justify-between text-sm text-light-on-surface-variant tabular-nums">
                  <span>Estimated delivery ({deliveryMethod === 'paxi' ? 'PAXI' : 'Courier'})</span>
                  <span>{qualifiesFree ? 'Free' : formatZar(shippingFee)}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-slate-heading tabular-nums">
                  <span>Subtotal</span>
                  <span>{formatZar(subtotal)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="min-h-[46px] w-full rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold hover:bg-botanical-teal transition-colors"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}
      </aside>
    </div>
  );
}
