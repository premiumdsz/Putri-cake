import React from 'react';
import { Icon } from '@iconify/react';
import { formatRupiah } from '../utils/whatsapp';

export default function ProductCard({
  product,
  isWished,
  onToggleWishlist,
  onAddToCart,
  onOpenDetail,
}) {
  const outOfStock = product.stock <= 0;

  return (
    <article className="product-card bg-white rounded-2xl sm:rounded-3xl border border-brand-border/70 p-2 sm:p-3 flex flex-col justify-between">
      <div>
        {/* Image with Love Button at Top-Right */}
        <div
          onClick={() => onOpenDetail(product.id)}
          className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-brand-soft aspect-[4/3] cursor-pointer"
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            aria-label="Simpan favorit"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            className={`absolute top-2 right-2 sm:top-2.5 sm:right-2.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/95 shadow-sm flex items-center justify-center transition-colors ${
              isWished ? 'text-brand' : 'text-brand-muted hover:text-brand'
            }`}
          >
            <Icon
              icon={isWished ? 'mdi:heart' : 'mdi:heart-outline'}
              className="w-4 h-4"
            />
          </button>
        </div>

        {/* Title, Flavor & Rating */}
        <div className="pt-2.5 sm:pt-3 px-0.5 sm:px-1 space-y-1">
          <div className="flex items-center justify-between gap-1">
            <p className="text-[11px] sm:text-xs text-brand-muted truncate">
              {product.flavor}
            </p>
            <span className="text-[11px] sm:text-xs font-semibold text-brand-text inline-flex items-center gap-0.5 shrink-0">
              <Icon icon="mdi:star" className="w-3.5 h-3.5 text-amber-400" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <h3
            onClick={() => onOpenDetail(product.id)}
            className="text-xs sm:text-sm font-bold text-brand-text hover:text-brand cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="text-[11px] sm:text-xs text-brand-muted leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>
      </div>

      {/* Highlighted Price + Lihat & Cart Icon */}
      <div className="pt-3 px-0.5 sm:px-1 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm sm:text-base font-extrabold text-brand truncate leading-tight">
            {formatRupiah(product.price)}
          </p>
          {product.originalPrice && (
            <p className="text-[10px] sm:text-[11px] text-brand-muted line-through truncate">
              {formatRupiah(product.originalPrice)}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenDetail(product.id)}
            className="hidden sm:inline-flex px-3.5 py-2 rounded-full bg-brand-soft hover:bg-brand-pill text-brand text-xs font-semibold transition-colors"
          >
            Lihat
          </button>
          <button
            type="button"
            disabled={outOfStock}
            aria-label="Tambah ke keranjang"
            onClick={() => onAddToCart && onAddToCart(product)}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-colors ${
              outOfStock
                ? 'bg-brand/30 text-white cursor-not-allowed'
                : 'bg-brand hover:bg-brand-hover text-white'
            }`}
          >
            <Icon icon="lucide:shopping-bag" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
