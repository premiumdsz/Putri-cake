import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { CATEGORIES, PRODUCTS, STORE_CONFIG } from '../data/cakes';
import { buildWhatsAppUrl, formatRupiah } from '../utils/whatsapp';
import { animateStaggerCards, gsap } from '../utils/animations';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage({
  product,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onOpenDetail,
  onBackToCatalog,
}) {
  const [variantIndex, setVariantIndex] = useState(0);
  const [sizeIndex, setSizeIndex] = useState(0);
  const [note, setNote] = useState('');
  const detailCardRef = useRef(null);
  const recGridRef = useRef(null);

  useEffect(() => {
    setVariantIndex(0);
    setSizeIndex(0);
    setNote('');

    const ctx = gsap.context(() => {
      if (detailCardRef.current) {
        gsap.fromTo(
          detailCardRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
      animateStaggerCards(recGridRef.current);
    });
    return () => ctx.revert();
  }, [product.id]);

  const catObj = CATEGORIES.find((c) => c.id === product.category);
  const selectedVariant = product.variants[variantIndex] || product.variants[0];
  const selectedSize = product.sizes[sizeIndex] || product.sizes[0];
  const isWished = wishlist.includes(product.id);
  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const handleOrderWA = () => {
    const lines = [
      `Halo Admin *${STORE_CONFIG.brandName}*, saya ingin memesan:`,
      '',
      `• *Produk:* ${product.name}`,
      `• *Varian:* ${selectedVariant.name}`,
      `• *Ukuran/Paket:* ${selectedSize}`,
      `• *Harga:* ${formatRupiah(product.price)}`,
    ];
    if (note.trim()) lines.push(`• *Catatan/Ucapan:* ${note.trim()}`);
    lines.push('', 'Mohon info ketersediaan dan total ongkirnya ya, terima kasih!');
    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  const recommendations = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-6 sm:space-y-10">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBackToCatalog}
          className="w-9 h-9 rounded-full bg-white border border-brand-border flex items-center justify-center text-brand-text hover:border-brand hover:text-brand transition-colors shrink-0"
        >
          <Icon icon="lucide:chevron-left" className="w-4 h-4" />
        </button>
        <p className="text-xs sm:text-sm text-brand-muted font-medium truncate">
          {catObj ? catObj.name : 'Katalog'} / {product.name}
        </p>
      </div>

      <div ref={detailCardRef} className="bg-white rounded-2xl sm:rounded-3xl border border-brand-border p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8">
        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden bg-brand-soft aspect-square relative">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <div className="absolute top-4 -right-10 rotate-45 bg-amber-300 text-amber-950 text-[10px] sm:text-xs font-extrabold px-11 py-1 shadow-sm tracking-wide uppercase">
                {product.badge}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          <div className="space-y-3 sm:space-y-4">
            <h1 className="text-xl sm:text-3xl font-extrabold text-brand-text line-clamp-2 sm:line-clamp-none">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <div className="flex items-center text-amber-400">
                <Icon icon="mdi:star" className="w-4 h-4" />
                <Icon icon="mdi:star" className="w-4 h-4" />
                <Icon icon="mdi:star" className="w-4 h-4" />
                <Icon icon="mdi:star" className="w-4 h-4" />
                <Icon icon="mdi:star" className="w-4 h-4" />
              </div>
              <span className="font-semibold text-brand-text">{product.rating.toFixed(1)}</span>
              <span className="text-brand-muted">({product.reviews} Ulasan)</span>
            </div>

            {/* Original Price + Discount % ABOVE Discounted Price */}
            <div className="flex flex-col gap-1">
              {product.originalPrice && (
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm text-brand-muted line-through">
                    {formatRupiah(product.originalPrice)}
                  </span>
                  {discountPct > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-brand-soft text-brand text-[11px] font-bold">
                      Hemat {discountPct}%
                    </span>
                  )}
                </div>
              )}
              <span className="text-2xl sm:text-3xl font-extrabold text-brand leading-tight">
                {formatRupiah(product.price)}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed line-clamp-3 sm:line-clamp-none">
              {product.description}
            </p>

            <div className="space-y-2 pt-1">
              <p className="text-sm font-semibold text-brand-text">
                Varian Rasa / Frosting: <span className="text-brand">{selectedVariant.name}</span>
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.name}
                    type="button"
                    title={v.name}
                    onClick={() => setVariantIndex(idx)}
                    style={{ backgroundColor: v.color }}
                    className={`w-8 h-8 rounded-full border-2 transition-transform ${
                      idx === variantIndex
                        ? 'border-brand scale-110 ring-2 ring-brand/25'
                        : 'border-brand-border'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <p className="text-sm font-semibold text-brand-text">
                Ukuran / Paket: <span className="text-brand">{selectedSize}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s, idx) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSizeIndex(idx)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                      idx === sizeIndex
                        ? 'bg-brand text-white border-brand'
                        : 'bg-brand-soft border-brand-border text-brand-text hover:border-brand'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              <label htmlFor="detail-note" className="text-sm font-semibold text-brand-text block">
                Catatan / Request Tulisan Kartu Ucapan (Opsional)
              </label>
              <input
                id="detail-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Contoh: Selamat Ulang Tahun Ibu, kirim jam 2 siang"
                className="w-full px-4 py-2.5 rounded-xl bg-brand-bg border border-brand-border text-sm focus:outline-none focus:border-brand"
              />
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={handleOrderWA}
                className="w-full sm:flex-1 py-3.5 px-5 rounded-full bg-[#C99A2E] hover:bg-[#B28522] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Icon icon="ic:baseline-whatsapp" className="w-5 h-5" />
                <span>Pesan via WhatsApp</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onAddToCart(product, selectedSize, selectedVariant.name)}
                  className="flex-1 sm:flex-initial py-3.5 px-5 rounded-full bg-brand-soft hover:bg-brand-pill text-brand font-semibold text-sm transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Icon icon="lucide:shopping-bag" className="w-4 h-4" />
                  <span>+ Keranjang</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="Simpan ke favorit"
                  className={`w-12 h-12 rounded-full border border-brand-border bg-white hover:border-brand flex items-center justify-center transition-colors shrink-0 ${
                    isWished ? 'text-brand border-brand/40 bg-brand-soft' : 'text-brand-muted hover:text-brand'
                  }`}
                >
                  <Icon
                    icon={isWished ? 'mdi:heart' : 'mdi:heart-outline'}
                    className="w-5 h-5"
                  />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-brand-border text-xs">
              <div className="flex items-start gap-2">
                <Icon icon="lucide:truck" className="w-4 h-4 text-brand mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-brand-text">Pengiriman Instan</p>
                  <p className="text-brand-muted">Same-day area kota</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Icon icon="lucide:cake" className="w-4 h-4 text-brand mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-brand-text">Fresh Baked 100%</p>
                  <p className="text-brand-muted">Dibuat fresh tiap hari</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Icon icon="lucide:gift" className="w-4 h-4 text-brand mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-brand-text">Gratis Kartu Ucapan</p>
                  <p className="text-brand-muted">Bisa request tulisan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-brand-text">Rekomendasi Kue Lainnya</h2>
          <a
            href="#katalog"
            className="text-sm font-semibold text-brand hover:underline flex items-center gap-1"
          >
            <span>Lihat Semua Katalog</span>
            <Icon icon="lucide:chevron-right" className="w-4 h-4" />
          </a>
        </div>
        <div ref={recGridRef} className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
          {recommendations.map((rec) => (
            <ProductCard
              key={rec.id}
              product={rec}
              isWished={wishlist.includes(rec.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={(p) => onAddToCart(p)}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
