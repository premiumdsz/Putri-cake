import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/**
 * Staggered reveal for product cards or grid items.
 * Uses fromTo with clearProps so elements never stay hidden after animation.
 */
export const animateStaggerCards = (containerEl, selector = '.product-card') => {
  if (!containerEl) return;
  const items = containerEl.querySelectorAll(selector);
  if (!items.length) return;

  gsap.fromTo(
    items,
    { opacity: 0, y: 24, scale: 0.97 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.45,
      stagger: 0.05,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    }
  );
};
