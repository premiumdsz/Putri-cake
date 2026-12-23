import React, { useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';
import { CATEGORIES, STORE_CONFIG } from '../data/cakes';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { gsap } from '../utils/animations';

export default function Footer({ onSelectCategory }) {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (footerRef.current) {
        gsap.fromTo(
          footerRef.current.querySelectorAll('.footer-col'),
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 92%',
              once: true,
            },
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  const waUrl = buildWhatsAppUrl(
    `Halo Admin ${STORE_CONFIG.brandName}, saya ingin bertanya mengenai katalog kue.`
  );

  return (
    <footer
      ref={footerRef}
      className="bg-gradient-to-b from-white to-[#FFF3F7] border-t border-brand-border/80 mt-8 sm:mt-14"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand Column */}
          <div className="footer-col space-y-3">
            <a
              href="#beranda"
              className="font-logo italic font-bold text-3xl tracking-wide bg-gradient-to-r from-[#A61C58] via-[#C8326E] to-[#DF608E] bg-clip-text text-transparent inline-block"
            >
              {STORE_CONFIG.brandName}
            </a>
            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
              {STORE_CONFIG.tagline}. Dibuat dengan bahan pilihan berkualitas tanpa pengawet untuk menemani setiap perayaan berharga Anda.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Putri Cake"
                className="w-9 h-9 rounded-full bg-[#FDF6E4] hover:bg-[#C99A2E] text-[#B28522] hover:text-white flex items-center justify-center transition-colors"
              >
                <Icon icon="ic:baseline-whatsapp" className="w-5 h-5" />
              </a>
              <a
                href="#info"
                aria-label="Instagram Putri Cake"
                className="w-9 h-9 rounded-full bg-brand-soft hover:bg-brand text-brand hover:text-white flex items-center justify-center transition-colors"
              >
                <Icon icon="mdi:instagram" className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigasi Cepat */}
          <div className="footer-col space-y-3">
            <h4 className="text-sm font-bold text-brand-text">Navigasi</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-brand-muted">
              <li>
                <a href="#beranda" className="hover:text-brand transition-colors inline-flex items-center gap-1.5">
                  <Icon icon="lucide:chevron-right" className="w-3.5 h-3.5 text-brand/60" />
                  Beranda
                </a>
              </li>
              <li>
                <a href="#katalog" className="hover:text-brand transition-colors inline-flex items-center gap-1.5">
                  <Icon icon="lucide:chevron-right" className="w-3.5 h-3.5 text-brand/60" />
                  Semua Katalog Kue
                </a>
              </li>
              <li>
                <a href="#galeri" className="hover:text-brand transition-colors inline-flex items-center gap-1.5">
                  <Icon icon="lucide:chevron-right" className="w-3.5 h-3.5 text-brand/60" />
                  Galeri Kue
                </a>
              </li>
              <li>
                <a href="#info" className="hover:text-brand transition-colors inline-flex items-center gap-1.5">
                  <Icon icon="lucide:chevron-right" className="w-3.5 h-3.5 text-brand/60" />
                  Info &amp; Cara Pesan
                </a>
              </li>
            </ul>
          </div>

          {/* Kategori Kue */}
          <div className="footer-col space-y-3">
            <h4 className="text-sm font-bold text-brand-text">Kategori Menu</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-brand-muted">
              {CATEGORIES.filter((c) => c.id !== 'semua').map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="hover:text-brand transition-colors inline-flex items-center gap-1.5 text-left"
                  >
                    <Icon icon="lucide:chevron-right" className="w-3.5 h-3.5 text-brand/60" />
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Jam & Layanan */}
          <div className="footer-col space-y-3">
            <h4 className="text-sm font-bold text-brand-text">Layanan &amp; Pengiriman</h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-brand-muted">
              <div className="flex items-start gap-2">
                <Icon icon="lucide:clock" className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>{STORE_CONFIG.openHours}</span>
              </div>
              <div className="flex items-start gap-2">
                <Icon icon="lucide:truck" className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Pengiriman Same-Day &amp; Kurir Instan</span>
              </div>
              <div className="flex items-start gap-2">
                <Icon icon="lucide:gift" className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Gratis Kartu Ucapan Custom</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-brand-border/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-brand-muted">
          <p>© 2026 {STORE_CONFIG.brandName}. Seluruh hak cipta dilindungi.</p>
          <p className="inline-flex items-center gap-1">
            Dibuat dengan <Icon icon="mdi:heart" className="w-3.5 h-3.5 text-brand" /> untuk momen manis Anda
          </p>
        </div>
      </div>
    </footer>
  );
}
