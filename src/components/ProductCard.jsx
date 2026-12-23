import React from 'react';
import { Icon } from '@iconify/react';
import { formatRupiah } from '../utils/whatsapp';

export default function ProductCard({
  product,
  isWished,
  onToggleWishlist,
  onOpenDetail,
}) {
  return (
    <article className="product-card bg-white rounded-2xl sm:rounded-3xl border border-brand-border/70 p-2 sm:p-3 flex flex-col justify-between">
      <div>
        <div
          onClick={() => onOpenDetail(product.id)}
          className="rounded-xl sm:rounded-2xl overflow-hidden bg-brand-soft aspect-[4/3] cursor-pointer"
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="pt-2.5 sm:pt-3 px-0.5 sm:px-1 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3
              onClick={() => onOpenDetail(product.id)}
              className="text-xs sm:text-sm font-bold text-brand-text hover:text-brand cursor-pointer line-clamp-1"
            >
              {product.name}
            </h3>
            <p className="text-[11px] sm:text-xs text-brand-muted truncate">
              {product.flavor}
            </p>
          </div>

          <button
            type="button"
            aria-label="Simpan favorit"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-brand-border flex items-center justify-center shrink-0 transition-colors ${
              isWished ? 'text-brand border-brand/40 bg-brand-soft' : 'text-brand-muted hover:text-brand'
            }`}
          >
            <Icon
              icon={isWished ? 'mdi:heart' : 'mdi:heart-outline'}
              className="w-3.5 h-3.5 sm:w-4 sm:h-4"
            />
          </button>
        </div>

        <p className="pt-1.5 sm:pt-2 px-0.5 sm:px-1 text-[11px] sm:text-xs text-brand-muted leading-relaxed line-clamp-2">
          {product.description}
        </p>
      </div>

      <div className="pt-3 px-0.5 sm:px-1 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-bold text-brand-text truncate">
              {formatRupiah(product.price)}
            </p>
            <p className="text-[10px] text-brand-muted">Harga</p>
          </div>

          <div className="hidden sm:block min-w-0">
            <p className="text-xs font-bold text-brand-text inline-flex items-center gap-0.5">
              <Icon icon="mdi:star" className="w-3 h-3 text-amber-400" />
              {product.rating.toFixed(1)}
            </p>
            <p className="text-[10px] text-brand-muted">Rating</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpenDetail(product.id)}
          className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-brand hover:bg-brand-hover text-white text-[11px] sm:text-xs font-semibold transition-colors shrink-0"
        >
          Lihat
        </button>
      </div>
    </article>
  );
}
