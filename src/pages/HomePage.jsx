import React, { useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';
import { CATEGORIES, MOMENTS, PRODUCTS, TESTIMONIALS } from '../data/cakes';
import { animateStaggerCards, gsap } from '../utils/animations';
import HeroCarousel from '../components/HeroCarousel';
import ProductCard from '../components/ProductCard';

const MARQUEE_ITEMS = [
  'FRESH BAKED TIAP HARI',
  'GRATIS KARTU UCAPAN CUSTOM',
  'PENGIRIMAN SAME-DAY KURIR INSTAN',
  'TANPA BAHAN PENGAWET',
  'ORDER CEPAT VIA WHATSAPP',
];

export default function HomePage({
  filters,
  onUpdateFilter,
  onGoToCatalogWithCategory,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onOpenDetail,
}) {
  const marqueeTrack1Ref = useRef(null);
  const marqueeTrack2Ref = useRef(null);
  const categoryGridRef = useRef(null);
  const gridRef = useRef(null);
  const momentsRef = useRef(null);
  const testimonialTrackRef = useRef(null);
  const testimonialTweenRef = useRef(null);
  const ctaBannerRef = useRef(null);

  const filteredProducts = PRODUCTS.filter((p) => {
    if (filters.category !== 'semua' && p.category !== filters.category) return false;
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.flavor.toLowerCase().includes(q);
    }
    return true;
  }).slice(0, 8);

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateStaggerCards(gridRef.current);
    });
    return () => ctx.revert();
  }, [filters.category, filters.search]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Infinite horizontal marquees (2 opposite directions)
      if (marqueeTrack1Ref.current) {
        gsap.to(marqueeTrack1Ref.current, {
          xPercent: -50,
          duration: 24,
          repeat: -1,
          ease: 'none',
        });
      }
      if (marqueeTrack2Ref.current) {
        gsap.fromTo(
          marqueeTrack2Ref.current,
          { xPercent: -50 },
          {
            xPercent: 0,
            duration: 26,
            repeat: -1,
            ease: 'none',
          }
        );
      }

      // Infinite auto-scroll testimonial slider
      if (testimonialTrackRef.current) {
        testimonialTweenRef.current = gsap.to(testimonialTrackRef.current, {
          xPercent: -50,
          duration: 28,
          repeat: -1,
          ease: 'none',
        });
      }

      const animateSection = (ref, selector, stagger = 0.08) => {
        if (!ref.current) return;
        const targets = selector ? ref.current.querySelectorAll(selector) : ref.current;
        gsap.fromTo(
          targets,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      };

      animateSection(categoryGridRef, '.cat-card', 0.07);
      animateSection(momentsRef, '.moment-card', 0.07);
      animateSection(ctaBannerRef, null, 0);
    });
    return () => ctx.revert();
  }, []);

  const momentIcons = [
    'lucide:cake',
    'lucide:heart-handshake',
    'lucide:package-open',
    'lucide:users',
    'lucide:coffee',
  ];

  const getCategoryCount = (catId) =>
    catId === 'semua'
      ? PRODUCTS.length
      : PRODUCTS.filter((p) => p.category === catId).length;

  return (
    <div className="relative overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 pt-3 sm:pt-6 pb-5 sm:pb-8">
        <HeroCarousel onSelectCategory={onGoToCatalogWithCategory} />
      </section>

      {/* 2. DUAL INFINITY SCROLL TEXT MARQUEE (OPPOSITE DIRECTIONS & TILTED -2deg / +3deg) */}
      <div className="relative py-5 sm:py-7 overflow-hidden select-none">
        {/* Strip 1: -2deg, bergerak ke kiri */}
        <div className="-rotate-2 scale-105 bg-gradient-to-r from-[#A61C58] via-[#C8326E] to-[#DF608E] text-white py-2.5 sm:py-3 overflow-hidden shadow-sm">
          <div ref={marqueeTrack1Ref} className="flex w-max whitespace-nowrap">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 sm:gap-10 px-3 sm:px-5">
                {MARQUEE_ITEMS.map((text, idx) => (
                  <span
                    key={`m1-${dup}-${idx}`}
                    className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-bold tracking-widest uppercase"
                  >
                    <Icon icon="lucide:sparkles" className="w-3.5 h-3.5 text-pink-200" />
                    {text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Strip 2: +3deg, bergerak ke kanan */}
        <div className="rotate-3 scale-105 -mt-1 sm:-mt-2 bg-[#FFF4E5] text-[#9E7318] border-y border-amber-200/80 py-2 sm:py-2.5 overflow-hidden shadow-sm">
          <div ref={marqueeTrack2Ref} className="flex w-max whitespace-nowrap">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 sm:gap-10 px-3 sm:px-5">
                {[...MARQUEE_ITEMS].reverse().map((text, idx) => (
                  <span
                    key={`m2-${dup}-${idx}`}
                    className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-bold tracking-widest uppercase"
                  >
                    <Icon icon="mdi:star-four-points" className="w-3.5 h-3.5 text-[#C99A2E]" />
                    {text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. SECTION PER KATEGORI (TANPA BORDER & BG PADA ICON) */}
      <section className="relative z-10 max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-brand">
              PILIHAN KATEGORI
            </span>
            <h2 className="text-lg sm:text-2xl font-bold text-brand-text">
              Jelajahi Kategori Kue
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-brand-muted">
            Klik kategori untuk langsung menyaring menu favoritmu
          </p>
        </div>

        <div
          ref={categoryGridRef}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-4"
        >
          {CATEGORIES.map((cat) => {
            const active = filters.category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onUpdateFilter('category', cat.id)}
                className={`cat-card group rounded-2xl sm:rounded-3xl p-3 sm:p-4 text-left border transition-all flex items-center sm:flex-col sm:items-start gap-3 ${
                  active
                    ? 'bg-gradient-to-br from-brand to-brand-light text-white border-transparent shadow-md'
                    : 'bg-white/95 hover:bg-brand-soft/60 border-brand-border text-brand-text shadow-sm'
                }`}
              >
                <Icon
                  icon={cat.icon}
                  className={`w-7 h-7 sm:w-8 sm:h-8 shrink-0 transition-transform group-hover:scale-110 ${
                    active ? 'text-white' : 'text-brand'
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold truncate">{cat.name}</p>
                  <p
                    className={`text-[11px] truncate ${
                      active ? 'text-pink-100' : 'text-brand-muted'
                    }`}
                  >
                    {getCategoryCount(cat.id)} Menu • {cat.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* DRIPPING GLAZE / LAYERED WAVE TRANSITION -> SOFT BLUSH SECTION */}
      <div className="relative z-10 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className="w-full h-12 sm:h-20">
          <path
            fill="#FCE7F0"
            fillOpacity="0.65"
            d="M0,40 C120,85 200,10 320,55 C440,95 520,20 660,52 C800,88 900,15 1040,56 C1180,92 1300,24 1440,48 L1440,96 L0,96 Z"
          />
          <path
            fill="#FFF2F6"
            d="M0,56 C90,92 160,34 250,62 C330,86 380,26 470,58 C560,90 640,32 740,66 C840,96 920,28 1020,60 C1120,92 1210,36 1310,64 C1375,82 1415,54 1440,46 L1440,96 L0,96 Z"
          />
        </svg>
      </div>

      {/* 4. KUE PILIHAN */}
      <section className="relative z-10 bg-[#FFF2F6]/90 py-6 sm:py-10">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 space-y-3 sm:space-y-5">
          <div className="flex items-end justify-between gap-2 sm:gap-4">
            <div>
              <h2 className="text-lg sm:text-2xl font-bold text-brand-text">Kue Pilihan</h2>
              <p className="text-xs sm:text-sm text-brand-muted mt-0.5">
                Menu terlaris yang paling disukai pelanggan Putri Cake
              </p>
            </div>
            <a
              href="#katalog"
              className="text-xs sm:text-sm font-semibold text-brand hover:underline flex items-center gap-1 shrink-0"
            >
              <span>Lihat Semua Katalog</span>
              <Icon icon="lucide:chevron-right" className="w-4 h-4" />
            </a>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 text-center text-sm text-brand-muted border border-brand-border">
              Kue dengan kata kunci "{filters.search}" tidak ditemukan.
            </div>
          ) : (
            <div ref={gridRef} className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWished={wishlist.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={(p) => onAddToCart(p)}
                  onOpenDetail={onOpenDetail}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* DRIPPING CREAM MELT TRANSITION -> BACK TO CREAM PAGE */}
      <div className="relative z-10 w-full overflow-hidden leading-none bg-[#FFF2F6]/90">
        <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className="w-full h-12 sm:h-20">
          <path
            fill="#F9D5E5"
            fillOpacity="0.45"
            d="M0,0 L1440,0 L1440,30 C1350,70 1280,15 1190,52 C1100,88 1020,20 920,58 C820,94 740,22 640,56 C540,90 450,18 350,54 C250,90 150,25 0,48 Z"
          />
          <path
            fill="#FFF9FB"
            d="M0,48 C140,18 220,78 360,46 C500,14 600,82 740,48 C880,14 980,76 1120,46 C1260,16 1360,64 1440,40 L1440,96 L0,96 Z"
          />
        </svg>
      </div>

      {/* 5. MOMEN SPESIAL */}
      <section className="relative z-10 max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div ref={momentsRef} className="space-y-4 sm:space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-brand">
              SESUAIKAN DENGAN ACARAMU
            </span>
            <h2 className="text-lg sm:text-2xl font-bold text-brand-text">
              Sempurna untuk Setiap Momen
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-4">
            {MOMENTS.map((moment, idx) => (
              <button
                key={moment}
                type="button"
                onClick={() => {
                  onUpdateFilter('moment', moment);
                  window.location.hash = 'katalog';
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="moment-card rounded-2xl bg-white/95 hover:bg-brand-soft border border-brand-border p-3.5 sm:p-4 text-center flex flex-col items-center gap-2 transition-colors shadow-sm group"
              >
                <span className="w-10 h-10 rounded-full bg-brand-soft group-hover:bg-white text-brand flex items-center justify-center transition-colors">
                  <Icon icon={momentIcons[idx % momentIcons.length]} className="w-5 h-5" />
                </span>
                <span className="text-xs sm:text-sm font-bold text-brand-text group-hover:text-brand">
                  {moment}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* LAYERED CARAMEL MELT TRANSITION -> SOFT PEACH TESTIMONIALS */}
      <div className="relative z-10 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className="w-full h-12 sm:h-20">
          <path
            fill="#FFE6D6"
            fillOpacity="0.65"
            d="M0,44 C140,88 260,12 400,52 C540,92 680,18 820,56 C960,94 1120,20 1280,54 C1360,72 1410,50 1440,38 L1440,96 L0,96 Z"
          />
          <path
            fill="#FFF4EE"
            d="M0,62 C110,28 210,88 330,54 C450,20 560,86 690,52 C820,18 930,84 1060,52 C1190,20 1320,76 1440,48 L1440,96 L0,96 Z"
          />
        </svg>
      </div>

      {/* 6. SECTION TESTIMONI PELANGGAN (AUTO-SCROLL SLIDER + FOTO PROFILE) */}
      <section className="relative z-10 bg-gradient-to-b from-[#FFF4EE] to-[#FFF8F5] py-6 sm:py-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 space-y-4 sm:space-y-6 mb-5">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-brand">
              KATA PELANGGAN KAMI
            </span>
            <h2 className="text-lg sm:text-2xl font-bold text-brand-text">
              Dipercaya untuk Momen Istimewa
            </h2>
          </div>
        </div>

        <div
          className="w-full overflow-hidden"
          onMouseEnter={() => testimonialTweenRef.current?.pause()}
          onMouseLeave={() => testimonialTweenRef.current?.resume()}
        >
          <div ref={testimonialTrackRef} className="flex w-max">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-stretch gap-3 sm:gap-5 px-1.5 sm:px-2.5">
                {TESTIMONIALS.map((t, idx) => (
                  <article
                    key={`${dup}-${t.name}-${idx}`}
                    className="w-[270px] sm:w-[320px] shrink-0 rounded-2xl sm:rounded-3xl bg-white/95 border border-brand-border/90 p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-sm"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-0.5 text-amber-400">
                          {Array.from({ length: t.rating }).map((_, sIdx) => (
                            <Icon key={sIdx} icon="mdi:star" className="w-4 h-4" />
                          ))}
                        </div>
                        <Icon icon="lucide:quote" className="w-5 h-5 text-brand/25" />
                      </div>
                      <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                        "{t.message}"
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-3 border-t border-brand-border/60">
                      <img
                        src={t.photo}
                        alt={t.name}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                        className="w-10 h-10 rounded-full object-cover border border-brand-border shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-brand-text truncate">
                          {t.name}
                        </p>
                        <p className="text-[11px] text-brand-muted truncate">{t.role}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DRIPPING WAVE TRANSITION -> BACK TO PAGE BG */}
      <div className="relative z-10 w-full overflow-hidden leading-none bg-[#FFF8F5]">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-10 sm:h-16">
          <path
            fill="#FFE6D6"
            fillOpacity="0.45"
            d="M0,24 C200,74 360,8 560,46 C760,84 940,12 1140,48 C1290,74 1380,32 1440,20 L1440,80 L0,80 Z"
          />
          <path
            fill="#FFF9FB"
            d="M0,42 C240,10 480,72 720,40 C960,8 1200,68 1440,36 L1440,80 L0,80 Z"
          />
        </svg>
      </div>

      {/* 7. CUSTOM ORDER & INFO BANNER (TANPA ICON DI BADGE PEMESANAN MUDAH) */}
      <section className="relative z-10 max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        <div
          ref={ctaBannerRef}
          className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#FFF0F6] via-[#FFF6F9] to-[#FFF2EB] border border-brand-border p-4 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-6 shadow-sm"
        >
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white text-brand text-xs font-bold shadow-sm">
              PEMESANAN MUDAH &amp; CUSTOM UCAPAN
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-brand-text">
              Butuh kue custom ucapan atau paket acara keluarga?
            </h3>
            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
              Pilih kue dari katalog, masukkan ke keranjang, atau konsultasikan langsung melalui tombol{' '}
              <strong>Chat Admin</strong> di pojok kanan bawah untuk konfirmasi stok dan jadwal kirim.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href="#katalog"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-brand to-brand-light hover:from-brand-hover hover:to-brand text-white text-xs sm:text-sm font-semibold shadow-sm transition-all"
            >
              <Icon icon="lucide:layout-grid" className="w-4 h-4" />
              <span>Jelajahi Katalog</span>
            </a>
            <a
              href="#info"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-brand-soft border border-brand-border text-brand text-xs sm:text-sm font-semibold transition-colors"
            >
              <Icon icon="lucide:info" className="w-4 h-4" />
              <span>Cara Pesan</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
