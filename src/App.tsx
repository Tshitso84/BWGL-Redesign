import { useEffect, useMemo, useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProductModal } from './components/ProductModal';
import { SearchModal } from './components/SearchModal';
import { WhatsAppFab } from './components/WhatsAppFab';
import { PRODUCTS } from './data/catalog';
import { useRoute } from './hooks/useRoute';
import { useTheme } from './hooks/useTheme';
import { AboutPage } from './pages/AboutPage';
import { CommercialPage } from './pages/CommercialPage';
import { ContactPage } from './pages/ContactPage';
import { DistributorsPage } from './pages/DistributorsPage';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import type { CartItem, PackSize, Product } from './types/store';

const STORAGE_KEY = 'bwgl_cart_v1';

const DEFAULT_CART: CartItem[] = [
  { productId: 'dishwashing', size: '5L', quantity: 1, autoRestock: true },
  { productId: 'pine-gel', size: '5L', quantity: 1, autoRestock: false },
];

function loadInitialCart(): CartItem[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_CART;
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Fallback to default cart when storage is unavailable
  }
  return DEFAULT_CART;
}

export default function App() {
  const { route, navigate } = useRoute();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [inspectState, setInspectState] = useState<{
    product: Product | null;
    size: PackSize;
  }>({ product: null, size: '5L' });
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return sum;
        return sum + product.variants[item.size].price * item.quantity;
      }, 0),
    [cart]
  );

  const handleAddToCart = (
    product: Product,
    size: PackSize,
    autoRestock: boolean
  ) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.size === size
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + 1,
          autoRestock: next[idx].autoRestock || autoRestock,
        };
        return next;
      }
      return [...prev, { productId: product.id, size, quantity: 1, autoRestock }];
    });
    setToast(`Added ${product.name} (${size}) to cart`);
  };

  const handleUpdateQty = (
    productId: string,
    size: PackSize,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: PackSize) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size))
    );
  };

  const handleToggleRestock = (productId: string, size: PackSize) => {
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.size === size
          ? { ...item, autoRestock: !item.autoRestock }
          : item
      )
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleReserveStarterPack = () => {
    setQuoteService('Distributor Starter Pack (R750)');
    navigate('/contact');
  };

  const renderPage = () => {
    switch (route) {
      case '/shop':
        return (
          <ShopPage
            cartSubtotal={cartSubtotal}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
            onInspectProduct={(product, size) => setInspectState({ product, size })}
          />
        );
      case '/commercial':
        return (
          <CommercialPage
            preselectedService={quoteService}
            onNavigate={navigate}
          />
        );
      case '/distributors':
        return (
          <DistributorsPage
            onNavigate={navigate}
            onReserveStarterPack={handleReserveStarterPack}
          />
        );
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/contact':
        return (
          <ContactPage
            cartSubtotal={cartSubtotal}
            preselectedService={quoteService}
            onNavigate={navigate}
          />
        );
      case '/':
      default:
        return (
          <HomePage
            cartSubtotal={cartSubtotal}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
            onInspectProduct={(product, size) => setInspectState({ product, size })}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {showAnnouncement && (
        <AnnouncementBar onDismiss={() => setShowAnnouncement(false)} />
      )}

      <Header
        currentRoute={route}
        cartCount={cartCount}
        resolvedTheme={resolvedTheme}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main id="top" className="flex-1">
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />

      <WhatsAppFab cartCount={cartCount} />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onToggleRestock={handleToggleRestock}
        onClearCart={handleClearCart}
      />

      <ProductModal
        product={inspectState.product}
        initialSize={inspectState.size}
        onClose={() => setInspectState((prev) => ({ ...prev, product: null }))}
        onAddToCart={handleAddToCart}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(product, size) => setInspectState({ product, size })}
      />

      {/* Subtle Transient Cart Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 px-4 py-2.5 rounded-full bg-[#1E293B] dark:bg-[#E0E3DF] text-white dark:text-[#101412] shadow-lg font-label text-xs sm:text-sm font-semibold flex items-center gap-3"
        >
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              setCartOpen(true);
            }}
            className="underline underline-offset-2 text-[#97E8C4] dark:text-[#005139] hover:text-white dark:hover:text-[#003827]"
          >
            View Cart
          </button>
        </div>
      )}
    </div>
  );
}
