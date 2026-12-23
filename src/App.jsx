import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { PRODUCTS, STORE_CONFIG } from './data/cakes';
import { buildWhatsAppUrl } from './utils/whatsapp';
import { gsap } from './utils/animations';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';
import CartDrawer from './components/CartDrawer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import GalleryPage from './pages/GalleryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import InfoPage from './pages/InfoPage';

const DEFAULT_FILTERS = {
  search: '',
  category: 'semua',
  moment: null,
  priceRange: 'all',
  flavor: null,
  size: null,
  quick: [],
};

const parseHash = () => {
  const hash = window.location.hash.replace(/^#/, '') || 'beranda';
  if (hash.startsWith('produk/')) {
    const id = hash.replace('produk/', '');
    if (PRODUCTS.some((p) => p.id === id)) {
      return { route: 'detail', productId: id };
    }
  }
  if (hash === 'katalog' || hash === 'galeri' || hash === 'info' || hash === 'beranda') {
    return { route: hash, productId: null };
  }
  return { route: 'beranda', productId: null };
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [navState, setNavState] = useState(parseHash);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState('');
  const floatingWaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (floatingWaRef.current) {
        gsap.to(floatingWaRef.current, {
          y: -6,
          duration: 1.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    });
    return () => ctx.revert();
  }, []);

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('putricake_cart') || '[]');
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('putricake_wishlist') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onHashChange = () => {
      setNavState(parseHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    localStorage.setItem('putricake_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('putricake_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      setToast(exists ? 'Dihapus dari favorit' : 'Disimpan ke favorit');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const addToCart = (product, size, variant) => {
    const chosenSize = size || product.sizes[0];
    const chosenVariant = variant || product.variants[0]?.name || 'Original';
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.id === product.id &&
          item.size === chosenSize &&
          item.variant === chosenVariant
      );
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0],
          size: chosenSize,
          variant: chosenVariant,
          qty: 1,
        },
      ];
    });
    setToast(`${product.name} ditambahkan ke keranjang`);
  };

  const updateCartQty = (idx, delta) => {
    setCart((prev) =>
      prev
        .map((item, i) => (i === idx ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeCartItem = (idx) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  const openDetail = (productId) => {
    window.location.hash = `produk/${productId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToCatalogWithCategory = (category) => {
    updateFilter('category', category || 'semua');
    window.location.hash = 'katalog';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const selectedProduct = PRODUCTS.find((p) => p.id === navState.productId);
  const floatingWaUrl = buildWhatsAppUrl(
    `Halo Admin ${STORE_CONFIG.brandName}, saya ingin bertanya tentang katalog kue.`
  );

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-text pb-16 lg:pb-0">
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      <Navbar
        route={navState.route}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        searchQuery={filters.search}
        onSearchChange={(val) => updateFilter('search', val)}
        onSearchSubmit={() => {
          if (navState.route !== 'katalog') {
            window.location.hash = 'katalog';
          }
        }}
      />

      <main className="flex-1">
        {navState.route === 'beranda' && (
          <HomePage
            filters={filters}
            onUpdateFilter={updateFilter}
            onGoToCatalogWithCategory={goToCatalogWithCategory}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
            onOpenDetail={openDetail}
          />
        )}

        {navState.route === 'katalog' && (
          <CatalogPage
            filters={filters}
            onUpdateFilter={updateFilter}
            onResetFilters={resetFilters}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
            onOpenDetail={openDetail}
          />
        )}

        {navState.route === 'detail' && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
            onOpenDetail={openDetail}
            onBackToCatalog={() => {
              window.location.hash = 'katalog';
            }}
          />
        )}

        {navState.route === 'galeri' && (
          <GalleryPage
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            onOpenDetail={openDetail}
          />
        )}

        {navState.route === 'info' && <InfoPage />}
      </main>

      <Footer onSelectCategory={goToCatalogWithCategory} />

      <CartDrawer
        isOpen={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
      />

      {/* Chat Admin ONLY at Bottom-Right (above mobile bottom bar) */}
      <a
        ref={floatingWaRef}
        href={floatingWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Admin via WhatsApp"
        className="fixed bottom-20 right-3 lg:bottom-6 lg:right-6 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-[#C99A2E] hover:bg-[#B28522] text-white shadow-md font-semibold text-xs sm:text-sm transition-colors"
      >
        <Icon icon="ic:baseline-whatsapp" className="w-5 h-5" />
        <span>Chat Admin</span>
      </a>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-brand-text text-white text-sm font-medium shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
