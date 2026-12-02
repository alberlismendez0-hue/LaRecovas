import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CartProvider } from './context/CartContext';
import {
  getCategoriesByKitchen,
  getExclusiveCategoriesByKitchen,
} from './data/menuData';
import Header from './components/Header';
import Hero from './components/Hero';
import KitchenSwitcher from './components/KitchenSwitcher';
import CategoryBar from './components/CategoryBar';
import MenuSection from './components/MenuSection';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import MobileCartBar from './components/MobileCartBar';
import CheckoutModal from './components/CheckoutModal';
import Footer from './components/Footer';

function Storefront() {
  const [activeKitchen, setActiveKitchen] = useState('italiana');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const categories = useMemo(
    () => getCategoriesByKitchen(activeKitchen),
    [activeKitchen]
  );

  const [activeCategoryId, setActiveCategoryId] = useState(
    categories[0]?.id || ''
  );

  // Reset active subcategory when switching kitchens
  useEffect(() => {
    setActiveCategoryId(categories[0]?.id || '');
  }, [categories]);

  // Count matches exclusive to the other kitchen while searching
  const otherKitchenMatchCount = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return 0;
    const otherId = activeKitchen === 'italiana' ? 'mexicana' : 'italiana';
    const otherCategories = getExclusiveCategoriesByKitchen(otherId);
    return otherCategories.reduce((count, cat) => {
      const hits = cat.items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          (item.description && item.description.toLowerCase().includes(q)) ||
          cat.name.toLowerCase().includes(q)
      );
      return count + hits.length;
    }, 0);
  }, [searchQuery, activeKitchen]);

  // Scroll spy calibrated to Sticky Header (64px)
  useEffect(() => {
    if (searchQuery.trim()) return;
    const sectionElements = categories
      .map((cat) => document.getElementById(cat.id))
      .filter(Boolean);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveCategoryId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-96px 0px -65% 0px',
        threshold: 0.05,
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [categories, searchQuery]);

  // Lock body scroll when any modal or drawer is open
  useEffect(() => {
    const anyOverlayOpen = Boolean(selectedProduct) || isCartOpen || isCheckoutOpen;
    document.body.style.overflow = anyOverlayOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProduct, isCartOpen, isCheckoutOpen]);

  const handleSelectCategory = (categoryId) => {
    setActiveCategoryId(categoryId);
    const el = document.getElementById(categoryId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleProductAdded = (productName) => {
    setToastMessage(`"${productName}" agregado a tu pedido`);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleGoToDrinks = () => {
    setIsCartOpen(false);
    setSearchQuery('');
    setActiveCategoryId('bebidas');
    setTimeout(() => {
      const el = document.getElementById('bebidas');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <Header onOpenCart={() => setIsCartOpen(true)} />

      <Hero />

      <KitchenSwitcher
        activeKitchen={activeKitchen}
        onSelectKitchen={setActiveKitchen}
      />

      <CategoryBar
        activeKitchen={activeKitchen}
        categories={categories}
        activeCategoryId={activeCategoryId}
        onSelectCategory={handleSelectCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <MenuSection
        activeKitchen={activeKitchen}
        categories={categories}
        searchQuery={searchQuery}
        otherKitchenMatchCount={otherKitchenMatchCount}
        onSwitchKitchen={setActiveKitchen}
        onClearSearch={() => setSearchQuery('')}
        onSelectProduct={setSelectedProduct}
        onQuickAdd={handleProductAdded}
      />

      <Footer />

      {/* Mobile Floating Cart Bar */}
      <MobileCartBar onOpenCart={() => setIsCartOpen(true)} />

      {/* Product Customization Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAdded={handleProductAdded}
      />

      {/* Shared Cart Slide-over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleProceedToCheckout}
        onGoToDrinks={handleGoToDrinks}
      />

      {/* Checkout Modal (Manual Verification + WhatsApp) */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      {/* Subtle Added-to-Cart Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 top-20 z-50 flex -translate-x-1/2 animate-fade-in items-center gap-2.5 rounded-full border border-cedar-soft/40 bg-walnut px-4 py-2.5 text-xs font-medium text-surface shadow-elevated sm:text-sm"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-cedar-soft" />
          <span className="whitespace-nowrap">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage('');
              setIsCartOpen(true);
            }}
            className="ml-1 rounded-full bg-surface/15 px-2.5 py-0.5 text-[11px] font-semibold text-surface hover:bg-surface/25"
          >
            Ver pedido
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Storefront />
    </CartProvider>
  );
}
