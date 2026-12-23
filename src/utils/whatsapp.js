import { STORE_CONFIG } from '../data/cakes';

export const formatRupiah = (num) =>
  'Rp ' + Number(num || 0).toLocaleString('id-ID');

export const buildWhatsAppUrl = (message) =>
  `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
