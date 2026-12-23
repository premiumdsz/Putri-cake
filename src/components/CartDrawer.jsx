import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { STORE_CONFIG } from '../data/cakes';
import { buildWhatsAppUrl, formatRupiah } from '../utils/whatsapp';
import { gsap } from '../utils/animations';

export default function CartDrawer({
  isOpen,
  cart,
  onClose,
  onUpdateQty,
  onRemoveItem,
}) {
  const [customerNote, setCustomerNote] = useState('');
  const drawerRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !drawerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        drawerRef.current,
        { x: '100%' },
        { x: 0, duration: 0.3, ease: 'power3.out', clearProps: 'transform' }
      );
    });
    return () => ctx.revert();
  }, [isOpen]);

  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckoutWA = () => {
    if (cart.length === 0) return;
    const itemsText = cart
      .map(
        (item, i) =>
          `${i + 1}. *${item.name}* (${item.variant}, ${item.size}) x${item.qty} = ${formatRupiah(
            item.price * item.qty
          )}`
      )
      .join('\n');

    const lines = [
      `Halo Admin *${STORE_CONFIG.brandName}*, saya ingin memesan:`,
      '',
      itemsText,
      '',
      `*Estimasi Total:* ${formatRupiah(total)}`,
    ];
    if (customerNote.trim()) {
      lines.push(`*Catatan/Alamat:* ${customerNote.trim()}`);
    }
    lines.push('', 'Mohon konfirmasi pesanan saya ya, terima kasih!');

    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]"
    >
      <div
        ref={drawerRef}
        className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-brand-border/70 flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-brand-text">
            Keranjang ({cart.reduce((s, i) => s + i.qty, 0)})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="p-2 rounded-full hover:bg-brand-soft text-brand-muted hover:text-brand transition-colors"
          >
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>

        {/* Clean Minimal Item List */}
        <div className="flex-1 overflow-y-auto px-5 divide-y divide-brand-border/60">
          {cart.length === 0 ? (
            <div className="text-center py-20 space-y-2">
              <Icon icon="lucide:shopping-bag" className="w-10 h-10 text-brand/30 mx-auto" />
              <p className="text-sm font-semibold text-brand-text">Keranjang kosong</p>
              <p className="text-xs text-brand-muted">
                Tambahkan kue favoritmu untuk pesan via WhatsApp.
              </p>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div
                key={`${item.id}-${item.size}-${item.variant}`}
                className="flex items-center gap-3.5 py-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0 bg-brand-soft"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-brand-text truncate">{item.name}</h4>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(idx)}
                      aria-label="Hapus item"
                      className="text-brand-muted hover:text-rose-500 transition-colors shrink-0"
                    >
                      <Icon icon="lucide:trash-2" className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-brand-muted truncate mt-0.5">
                    {item.variant} • {item.size}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-sm font-bold text-brand">
                      {formatRupiah(item.price * item.qty)}
                    </p>
                    <div className="inline-flex items-center gap-2 bg-brand-soft/70 rounded-full px-2.5 py-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, -1)}
                        className="w-5 h-5 text-xs font-bold text-brand-text hover:text-brand"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, 1)}
                        className="w-5 h-5 text-xs font-bold text-brand-text hover:text-brand"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Clean Footer */}
        <div className="p-5 border-t border-brand-border/70 bg-white space-y-3.5">
          <input
            type="text"
            value={customerNote}
            onChange={(e) => setCustomerNote(e.target.value)}
            placeholder="Catatan: tanggal kirim / alamat (opsional)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-brand-bg border border-brand-border/80 text-xs sm:text-sm focus:outline-none focus:border-brand"
          />

          <div className="flex items-center justify-between text-sm sm:text-base font-bold text-brand-text">
            <span>Total</span>
            <span className="text-brand">{formatRupiah(total)}</span>
          </div>

          <button
            type="button"
            disabled={cart.length === 0}
            onClick={handleCheckoutWA}
            className="w-full py-3.5 px-5 rounded-full bg-[#C99A2E] hover:bg-[#B28522] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Icon icon="ic:baseline-whatsapp" className="w-5 h-5" />
            <span>Pesan via WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}
