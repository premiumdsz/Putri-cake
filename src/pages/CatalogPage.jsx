import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import {
  CATEGORIES,
  FLAVORS,
  MOMENTS,
  PRICE_RANGES,
  PRODUCTS,
  QUICK_FILTERS,
  SIZES,
} from '../data/cakes';
import { animateStaggerCards, gsap } from '../utils/animations';
import ProductCard from '../components/ProductCard';

export default function CatalogPage({
  filters,
  onUpdateFilter,
  onResetFilters,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onOpenDetail,
}) {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const gridRef = useRef(null);

  const filtered = PRODUCTS.filter((p) => {
    if (filters.category !== 'semua' && p.category !== filters.category) return false;
    if (filters.moment && !p.moments.includes(filters.moment)) return false;
    if (filters.flavor && p.flavor !== filters.flavor) return false;
    if (filters.size && !p.sizes.includes(filters.size)) return false;

    if (filters.priceRange === 'under-50' && p.price >= 50000) return false;
    if (filters.priceRange === '50-150' && (p.price < 50000 || p.price > 150000)) return false;
    if (filters.priceRange === 'above-150' && p.price <= 150000) return false;

    if (filters.quick.includes('bestSeller') && p.rating < 4.9) return false;
    if (filters.quick.includes('readyToday') && !p.readyToday) return false;
    if (filters.quick.includes('promo') && !p.originalPrice) return false;
    if (filters.quick.includes('freeCard') && !p.freeCard) return false;

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.flavor.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const toggleQuick = (id) => {
    const next = filters.quick.includes(id)
      ? filters.quick.filter((item) => item !== id)
      : [...filters.quick, id];
    onUpdateFilter('quick', next);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateStaggerCards(gridRef.current);
    });
    return () => ctx.revert();
  }, [filters]);

  return (
    <section className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-3 sm:py-6 space-y-3 sm:space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-text">Katalog Putri Cake</h1>
          <p className="text-sm text-brand-muted mt-0.5">
            Temukan kue segar dan dessert pilihan sesuai momen spesialmu
          </p>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Icon
              icon="lucide:search"
              className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2"
            />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => onUpdateFilter('search', e.target.value)}
              placeholder="Cari kue impianmu..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-brand-border text-sm focus:outline-none focus:border-brand transition-colors"
            />
          </div>
          <button
            type="button"
            onClick={() => setMobileFilterOpen((v) => !v)}
            className="lg:hidden px-4 py-2.5 rounded-full bg-white border border-brand-border text-sm font-semibold text-brand-text flex items-center gap-1.5"
          >
            <Icon icon="lucide:sliders-horizontal" className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-start">
        <aside
          className={`${
            mobileFilterOpen ? 'block' : 'hidden'
          } lg:block lg:col-span-3 bg-white rounded-2xl sm:rounded-3xl border border-brand-border p-3 sm:p-5 space-y-4 sm:space-y-6 lg:sticky lg:top-20`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-sm text-brand-text">
              <Icon icon="lucide:filter" className="w-4 h-4 text-brand" />
              Filter Produk
            </div>
            <button
              type="button"
              onClick={onResetFilters}
              className="text-xs font-semibold text-brand hover:underline"
            >
              Reset
            </button>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
              Jenis Kue
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {CATEGORIES.map((cat) => {
                const active = filters.category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onUpdateFilter('category', cat.id)}
                    className={`p-2.5 rounded-2xl border text-center flex flex-col items-center gap-1.5 transition-all ${
                      active
                        ? 'bg-brand border-brand text-white shadow-sm'
                        : 'bg-brand-soft/60 border-brand-border text-brand-text hover:border-brand'
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-10 h-10 rounded-full object-cover border-2 border-white"
                    />
                    <span className="text-[11px] font-semibold leading-tight">
                      {cat.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
              Momen &amp; Acara
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {MOMENTS.map((m) => {
                const active = filters.moment === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => onUpdateFilter('moment', active ? null : m)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      active
                        ? 'bg-brand text-white border-brand'
                        : 'bg-brand-bg border-brand-border text-brand-text hover:border-brand'
                    }`}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
              Rentang Harga
            </h3>
            <div className="space-y-1.5">
              {PRICE_RANGES.map((pr) => {
                const active = filters.priceRange === pr.id;
                return (
                  <button
                    key={pr.id}
                    type="button"
                    onClick={() => onUpdateFilter('priceRange', pr.id)}
                    className={`w-full text-left px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-brand text-white'
                        : 'bg-brand-bg border border-brand-border text-brand-text hover:border-brand'
                    }`}
                  >
                    {pr.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
              Varian Rasa
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {FLAVORS.map((f) => {
                const active = filters.flavor === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => onUpdateFilter('flavor', active ? null : f)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      active
                        ? 'bg-brand text-white border-brand'
                        : 'bg-brand-bg border-brand-border text-brand-text hover:border-brand'
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
              Ukuran / Paket
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {SIZES.map((s) => {
                const active = filters.size === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => onUpdateFilter('size', active ? null : s)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      active
                        ? 'bg-brand text-white border-brand'
                        : 'bg-brand-bg border-brand-border text-brand-text hover:border-brand'
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
              Filter Cepat
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_FILTERS.map((q) => {
                const active = filters.quick.includes(q.id);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => toggleQuick(q.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      active
                        ? 'bg-brand text-white border-brand'
                        : 'bg-brand-bg border-brand-border text-brand-text hover:border-brand'
                    }`}
                  >
                    {q.label}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-9 space-y-4">
          <div className="text-sm text-brand-muted">
            Menampilkan {filtered.length} dari {PRODUCTS.length} kue
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-3xl border border-brand-border p-10 text-center space-y-3">
              <p className="text-base font-bold text-brand-text">
                Kue yang kamu cari belum ditemukan
              </p>
              <p className="text-sm text-brand-muted">
                Coba ubah kata kunci atau reset filter untuk melihat semua menu Putri Cake.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="px-5 py-2.5 rounded-full bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors"
              >
                Tampilkan Semua Kue
              </button>
            </div>
          ) : (
            <div ref={gridRef} className="grid grid-cols-2 xl:grid-cols-3 gap-2.5 sm:gap-5">
              {filtered.map((product) => (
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
      </div>
    </section>
  );
}
