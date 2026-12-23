import React, { useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';
import { STORE_CONFIG } from '../data/cakes';
import { gsap } from '../utils/animations';

export default function InfoPage() {
  const stepsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (stepsRef.current) {
        gsap.fromTo(
          stepsRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="max-w-5xl mx-auto px-2 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-4 sm:space-y-8">
      <div className="bg-white/95 rounded-2xl sm:rounded-3xl border border-brand-border p-3.5 sm:p-10 space-y-4 sm:space-y-6 shadow-sm">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-soft text-brand text-xs font-bold">
            <Icon icon="lucide:info" className="w-3.5 h-3.5" />
            INFORMASI TOKO &amp; PEMESANAN
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-text">
            Cara Pesan di {STORE_CONFIG.brandName}
          </h1>
          <p className="text-sm text-brand-muted">
            Semua pemesanan dan konsultasi custom kue dilayani langsung melalui tombol{' '}
            <strong>Chat Admin</strong> di kanan bawah agar lebih cepat dan akurat.
          </p>
        </div>

        <div ref={stepsRef} className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5">
          <div className="rounded-2xl bg-gradient-to-br from-[#FFF2F7] to-[#FFF9FB] border border-brand-border p-4 sm:p-5 space-y-2">
            <span className="w-8 h-8 rounded-full bg-gradient-to-r from-brand to-brand-light text-white font-bold text-sm flex items-center justify-center">
              1
            </span>
            <h3 className="font-bold text-brand-text">Pilih Kue dari Katalog</h3>
            <p className="text-sm text-brand-muted">
              Telusuri menu kue berdasarkan kategori, ukuran, atau momen acara yang kamu inginkan.
            </p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-[#FFF4EC] to-[#FFF9F6] border border-brand-border p-4 sm:p-5 space-y-2">
            <span className="w-8 h-8 rounded-full bg-gradient-to-r from-brand to-brand-light text-white font-bold text-sm flex items-center justify-center">
              2
            </span>
            <h3 className="font-bold text-brand-text">Klik Pesan via WhatsApp</h3>
            <p className="text-sm text-brand-muted">
              Pesan satuan dari halaman detail atau kumpulkan beberapa menu di keranjang lalu
              checkout ke WhatsApp.
            </p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-[#F6F2FF] to-[#FBF9FF] border border-brand-border p-4 sm:p-5 space-y-2">
            <span className="w-8 h-8 rounded-full bg-gradient-to-r from-brand to-brand-light text-white font-bold text-sm flex items-center justify-center">
              3
            </span>
            <h3 className="font-bold text-brand-text">Konfirmasi &amp; Pengiriman</h3>
            <p className="text-sm text-brand-muted">
              Admin akan mengonfirmasi jadwal pengiriman, ongkir kurir instan, serta detail
              pembayaran (QRIS / Transfer).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-brand-border text-sm">
          <div className="space-y-1">
            <p className="font-bold text-brand-text inline-flex items-center gap-1.5">
              <Icon icon="lucide:clock" className="w-4 h-4 text-brand" />
              Jam Operasional
            </p>
            <p className="text-brand-muted">{STORE_CONFIG.openHours}</p>
          </div>
          <div className="space-y-1">
            <p className="font-bold text-brand-text inline-flex items-center gap-1.5">
              <Icon icon="ic:baseline-whatsapp" className="w-4 h-4 text-emerald-600" />
              WhatsApp Admin
            </p>
            <p className="text-brand font-semibold">{STORE_CONFIG.whatsappDisplay}</p>
          </div>
        </div>

        <div>
          <a
            href="#katalog"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-brand to-brand-light hover:from-brand-hover hover:to-brand text-white font-semibold text-sm transition-all shadow-sm"
          >
            <Icon icon="lucide:layout-grid" className="w-4 h-4" />
            <span>Lihat Katalog Kue</span>
          </a>
        </div>
      </div>
    </section>
  );
}
