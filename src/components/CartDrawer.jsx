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
        { x: 0, duration: 0.32, ease: 'power3.out', clearProps: 'transform' }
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
      <div ref={drawerRef} className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">
        <div className="px-6 py-4 border-b border-brand-border flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-brand-text">Keranjang Pesanan</h2>
            <p className="text-xs text-brand-muted">Siap dikirim ke WhatsApp Admin Putri Cake</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="p-2 rounded-full hover:bg-brand-soft text-brand-muted hover:text-brand"
          >
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-14 space-y-3">
              <Icon icon="lucide:shopping-bag" className="w-10 h-10 text-brand/40 mx-auto" />
              <p className="text-sm font-bold text-brand-text">Keranjang masih kosong</p>
              <p className="text-xs text-brand-muted">
                Pilih kue favoritmu dari katalog untuk dipesan via WhatsApp.
              </p>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div
                key={`${item.id}-${item.size}-${item.variant}`}
                className="flex gap-3.5 p-3 rounded-2xl bg-brand-bg border border-brand-border"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <h4 className="text-sm font-bold text-brand-text truncate">{item.name}</h4>
                  <p className="text-xs text-brand-muted">
                    {item.variant} • {item.size}
                  </p>
                  <p className="text-xs font-extrabold text-brand">
                    {formatRupiah(item.price)}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <div className="inline-flex items-center gap-2 bg-white border border-brand-border rounded-full px-2 py-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, -1)}
                        className="w-5 h-5 text-xs font-bold text-brand-text hover:text-brand"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold px-1">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, 1)}
                        className="w-5 h-5 text-xs font-bold text-brand-text hover:text-brand"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(idx)}
                      className="text-xs text-rose-500 hover:underline font-medium inline-flex items-center gap-1"
                    >
                      <Icon icon="lucide:trash-2" className="w-3.5 h-3.5" />
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-brand-border bg-brand-bg space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="cart-customer-note"
              className="text-xs font-semibold text-brand-text block"
            >
              Tanggal Kirim / Alamat / Catatan (Opsional)
            </label>
            <input
              id="cart-customer-note"
              type="text"
              value={customerNote}
              onChange={(e) => setCustomerNote(e.target.value)}
              placeholder="Contoh: Kirim besok jam 10 pagi ke Jl. Melati No. 5"
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-brand-border text-sm focus:outline-none focus:border-brand"
            />
          </div>

          <div className="flex items-center justify-between text-base font-bold text-brand-text">
            <span>Estimasi Total</span>
            <span className="text-brand">{formatRupiah(total)}</span>
          </div>

          <button
            type="button"
            disabled={cart.length === 0}
            onClick={handleCheckoutWA}
            className="w-full py-3.5 px-5 rounded-full bg-[#C99A2E] hover:bg-[#B28522] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Icon icon="ic:baseline-whatsapp" className="w-5 h-5" />
            <span>Checkout Pesanan via WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}
