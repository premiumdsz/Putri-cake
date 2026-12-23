import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { CATEGORIES, PRODUCTS, STORE_CONFIG } from '../data/cakes';
import { buildWhatsAppUrl, formatRupiah } from '../utils/whatsapp';
import { animateStaggerCards, gsap } from '../utils/animations';

export default function GalleryPage({ wishlist, onToggleWishlist, onOpenDetail }) {
  const [selectedCat, setSelectedCat] = useState('semua');
  const [activeItem, setActiveItem] = useState(null);
  const gridRef = useRef(null);
  const modalCardRef = useRef(null);

  const items = PRODUCTS.filter(
    (p) => selectedCat === 'semua' || p.category === selectedCat
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateStaggerCards(gridRef.current, '.gallery-item');
    });
    return () => ctx.revert();
  }, [selectedCat]);

  useEffect(() => {
    if (!activeItem || !modalCardRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        modalCardRef.current,
        { opacity: 0, scale: 0.94, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    });
    return () => ctx.revert();
  }, [activeItem]);

  const handleOrderWA = (product) => {
    const lines = [
      `Halo Admin *${STORE_CONFIG.brandName}*, saya tertarik dengan kue dari Galeri:`,
      '',
      `• *Produk:* ${product.name}`,
      `• *Harga:* ${formatRupiah(product.price)}`,
      '',
      'Mohon info ketersediaannya ya, terima kasih!',
    ];
    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-5 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-brand">
            DOKUMENTASI &amp; KOLEKSI
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-brand-text">
            Galeri Putri Cake
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-0.5">
            Klik foto kue untuk melihat detail tampilan penuh
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          {CATEGORIES.map((cat) => {
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-brand text-white'
                    : 'bg-white border border-brand-border text-brand-text hover:border-brand'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gallery Grid */}
      <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveItem(item)}
            className="gallery-item group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-brand-soft aspect-[4/5] text-left shadow-sm focus:outline-none"
          >
            <img
              src={item.images[0]}
              alt={item.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
            <div className="absolute bottom-3 left-3 right-3 text-white">
              <p className="text-xs sm:text-sm font-bold line-clamp-1">{item.name}</p>
              <p className="text-[11px] text-white/80">{formatRupiah(item.price)}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Immersive Full-Bleed Detail Modal (Matches Reference Image) */}
      {activeItem && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveItem(null);
          }}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            ref={modalCardRef}
            className="relative w-full max-w-sm sm:max-w-md h-[84vh] max-h-[680px] rounded-[28px] overflow-hidden shadow-2xl bg-black"
          >
            {/* Full-Bleed Background Photo */}
            <img
              src={activeItem.images[0]}
              alt={activeItem.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/60" />

            {/* Top Circular Back & Bookmark Buttons */}
            <div className="relative z-10 flex items-center justify-between p-4 sm:p-5">
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Tutup galeri"
                className="w-10 h-10 rounded-full bg-white text-brand-text flex items-center justify-center shadow-md hover:bg-pink-50 transition-colors"
              >
                <Icon icon="lucide:chevron-left" className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(activeItem.id)}
                aria-label="Simpan kue"
                className={`w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md hover:bg-pink-50 transition-colors ${
                  wishlist.includes(activeItem.id) ? 'text-brand' : 'text-brand-text'
                }`}
              >
                <Icon
                  icon={wishlist.includes(activeItem.id) ? 'mdi:heart' : 'mdi:heart-outline'}
                  className="w-5 h-5"
                />
              </button>
            </div>

            {/* Bottom Floating Glassmorphism Info Card */}
            <div className="absolute bottom-4 left-4 right-4 z-10 rounded-3xl bg-black/45 backdrop-blur-md border border-white/20 p-4 sm:p-5 text-white space-y-3.5">
              {/* Title & Subtitle */}
              <div className="flex items-start gap-2.5">
                <Icon icon="lucide:cake" className="w-5 h-5 text-white/90 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <h2 className="text-lg sm:text-xl font-bold leading-tight truncate">
                    {activeItem.name}
                  </h2>
                  <p className="text-xs text-white/80">
                    {STORE_CONFIG.brandName} • {activeItem.flavor}
                  </p>
                </div>
              </div>

              <div className="border-t border-white/20" />

              {/* 3 Compact Stats Row */}
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="flex items-center gap-1.5">
                  <Icon icon="mdi:star-outline" className="w-4 h-4 text-white/90 shrink-0" />
                  <span className="font-semibold">{activeItem.rating.toFixed(1)}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Icon icon="lucide:tag" className="w-4 h-4 text-white/90 shrink-0" />
                  <span className="font-semibold truncate">{formatRupiah(activeItem.price)}</span>
                </div>
                <div className="flex items-center gap-1.5 justify-end">
                  <Icon icon="lucide:clock" className="w-4 h-4 text-white/90 shrink-0" />
                  <span className="font-semibold truncate">
                    {activeItem.readyToday ? 'Hari Ini' : 'Pre-Order'}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <p className="text-xs font-bold text-white">Description</p>
                <p className="text-[11px] sm:text-xs text-white/85 leading-relaxed line-clamp-3">
                  {activeItem.description}{' '}
                  <button
                    type="button"
                    onClick={() => {
                      const id = activeItem.id;
                      setActiveItem(null);
                      onOpenDetail(id);
                    }}
                    className="underline font-semibold text-white hover:text-pink-200"
                  >
                    Read More
                  </button>
                </p>
              </div>

              {/* White Pill CTA Button */}
              <button
                type="button"
                onClick={() => handleOrderWA(activeItem)}
                className="w-full py-3 rounded-full bg-white hover:bg-pink-50 text-brand-text font-bold text-sm transition-colors shadow"
              >
                Pesan Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
