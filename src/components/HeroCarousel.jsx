import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { HERO_SLIDES } from '../data/cakes';
import { gsap } from '../utils/animations';

export default function HeroCarousel({ onSelectCategory }) {
  const [index, setIndex] = useState(0);
  const contentRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.07,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      }
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.08, opacity: 0.35 },
          { scale: 1, opacity: 0.58, duration: 0.85, ease: 'power2.out' }
        );
      }
    });
    return () => ctx.revert();
  }, [index]);

  const slide = HERO_SLIDES[index];

  return (
    <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-brand-border/80 bg-[#3B1527] min-h-[240px] sm:min-h-[370px]">
      <div className="relative w-full h-full min-h-[240px] sm:min-h-[370px] flex items-center">
        <img
          ref={bgRef}
          src={slide.image}
          alt={slide.title}
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#361123]/95 via-[#581D3A]/75 to-[#7A2A52]/25" />
        <div
          ref={contentRef}
          className="relative z-10 px-6 sm:px-16 py-7 sm:py-10 max-w-2xl text-white space-y-2.5 sm:space-y-3"
        >
          <p className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-pink-200">
            {slide.badge}
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            {slide.title}
          </h1>
          <p className="text-xs sm:text-sm text-pink-100/90 max-w-lg">
            {slide.subtitle}
          </p>
          <div className="flex items-center gap-3 pt-1">
            <span className="text-xs font-bold uppercase tracking-wider text-pink-200">
              {slide.highlightLabel}
            </span>
            <span className="text-2xl sm:text-3xl font-black text-white">
              {slide.highlightValue}
            </span>
          </div>
          <p className="text-xs font-semibold tracking-wide text-pink-100">
            {slide.priceNote}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onSelectCategory(slide.category)}
              className="px-5 py-2.5 rounded-full bg-white text-brand font-bold text-xs sm:text-sm hover:bg-pink-50 transition-colors shadow inline-flex items-center gap-1.5"
            >
              <span>{slide.ctaText}</span>
              <Icon icon="lucide:arrow-right" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label="Slide sebelumnya"
        onClick={() => setIndex((index - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-brand-text items-center justify-center shadow transition"
      >
        <Icon icon="lucide:chevron-left" className="w-5 h-5" />
      </button>

      <button
        type="button"
        aria-label="Slide berikutnya"
        onClick={() => setIndex((index + 1) % HERO_SLIDES.length)}
        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-brand-text items-center justify-center shadow transition"
      >
        <Icon icon="lucide:chevron-right" className="w-5 h-5" />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Slide ${idx + 1}`}
            onClick={() => setIndex(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === index ? 'w-7 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
