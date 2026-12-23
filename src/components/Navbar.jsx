import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { STORE_CONFIG } from '../data/cakes';
import { gsap } from '../utils/animations';

export default function Navbar({
  route,
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
}) {
  const badgeRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (cartCount > 0 && badgeRef.current) {
      gsap.fromTo(
        badgeRef.current,
        { scale: 0.5 },
        { scale: 1, duration: 0.35, ease: 'back.out(2.2)' }
      );
    }
  }, [cartCount]);

  const linkClass = (target) => {
    const isActive = route === target || (route === 'detail' && target === 'katalog');
    return `py-1 border-b-2 transition-colors whitespace-nowrap ${
      isActive
        ? 'text-brand border-brand font-bold'
        : 'border-transparent hover:text-brand'
    }`;
  };

  const bottomLinkClass = (target) => {
    const isActive = route === target || (route === 'detail' && target === 'katalog');
    return `flex flex-col items-center justify-center gap-0.5 flex-1 py-1.5 text-[11px] font-semibold transition-colors ${
      isActive ? 'text-brand' : 'text-brand-muted hover:text-brand'
    }`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearchSubmit) onSearchSubmit();
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? 'lg:top-3 lg:px-6' : ''
        }`}
      >
        <div
          className={`mx-auto transition-all duration-300 ${
            scrolled
              ? 'max-w-7xl lg:max-w-5xl bg-white/90 lg:bg-white/65 backdrop-blur-xl border-b lg:border border-brand-border/80 lg:border-white/70 lg:rounded-full lg:shadow-[0_12px_36px_-10px_rgba(166,28,88,0.18)]'
              : 'max-w-full bg-white/90 backdrop-blur-md border-b border-brand-border/80'
          }`}
        >
          <div
            className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-5 transition-all duration-300 ${
              scrolled ? 'h-14' : 'h-14 sm:h-16'
            }`}
          >
          {/* Exclusive Text-Only Logo */}
          <a
            href="#beranda"
            className="font-logo italic font-bold text-2xl sm:text-3xl tracking-wide bg-gradient-to-r from-[#A61C58] via-[#C8326E] to-[#DF608E] bg-clip-text text-transparent shrink-0"
          >
            {STORE_CONFIG.brandName}
          </a>

          {/* Center Nav Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            <a href="#beranda" className={linkClass('beranda')}>Beranda</a>
            <a href="#katalog" className={linkClass('katalog')}>Katalog</a>
            <a href="#galeri" className={linkClass('galeri')}>Galeri</a>
            <a href="#info" className={linkClass('info')}>Info &amp; Cara Pesan</a>
          </nav>

          {/* Search Input + Desktop Cart */}
          <div className="flex items-center gap-2 sm:gap-3 flex-1 lg:flex-initial justify-end">
            <form onSubmit={handleSubmit} className="relative flex-1 max-w-[200px] sm:max-w-[260px] lg:w-64">
              <Icon
                icon="lucide:search"
                className="w-4 h-4 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cari kue..."
                className="w-full pl-9 pr-3 py-1.5 sm:py-2 rounded-full bg-brand-soft/70 focus:bg-white border border-brand-border text-xs sm:text-sm focus:outline-none focus:border-brand transition-colors"
              />
            </form>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Buka keranjang pesanan"
              className="hidden lg:inline-flex relative p-2.5 rounded-xl bg-brand-soft hover:bg-brand-pill text-brand transition-colors shrink-0"
            >
              <Icon icon="lucide:shopping-bag" className="w-5 h-5" />
              {cartCount > 0 && (
                <span
                  ref={badgeRef}
                  className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-gradient-to-r from-brand to-brand-light text-white text-[11px] font-bold flex items-center justify-center shadow"
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi Mobile"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-brand-border shadow-[0_-6px_20px_-6px_rgba(184,41,100,0.12)] px-2 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="flex items-end justify-around h-16 pb-1.5">
          <a href="#beranda" className={bottomLinkClass('beranda')}>
            <Icon icon="lucide:home" className="w-5 h-5" />
            <span>Beranda</span>
          </a>
          <a href="#galeri" className={bottomLinkClass('galeri')}>
            <Icon icon="lucide:image" className="w-5 h-5" />
            <span>Galeri</span>
          </a>

          {/* Center Special Katalog Button */}
          <a
            href="#katalog"
            className="flex flex-col items-center justify-center flex-1 -mt-5"
          >
            <span
              className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg ring-4 ring-white transition-transform active:scale-95 ${
                route === 'katalog' || route === 'detail'
                  ? 'bg-brand text-white'
                  : 'bg-gradient-to-br from-brand to-brand-light text-white'
              }`}
            >
              <Icon icon="lucide:layout-grid" className="w-5 h-5" />
            </span>
            <span
              className={`text-[11px] font-bold mt-1 ${
                route === 'katalog' || route === 'detail' ? 'text-brand' : 'text-brand-text'
              }`}
            >
              Katalog
            </span>
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            className="flex flex-col items-center justify-center gap-0.5 flex-1 py-1.5 text-[11px] font-semibold text-brand-muted hover:text-brand transition-colors relative"
          >
            <span className="relative">
              <Icon icon="lucide:shopping-bag" className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-[17px] h-[17px] px-1 rounded-full bg-brand text-white text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </span>
            <span>Keranjang</span>
          </button>
          <a href="#info" className={bottomLinkClass('info')}>
            <Icon icon="lucide:info" className="w-5 h-5" />
            <span>Info</span>
          </a>
        </div>
      </nav>
    </>
  );
}
