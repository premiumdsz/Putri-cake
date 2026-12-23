import React, { useEffect, useRef } from 'react';
import { STORE_CONFIG } from '../data/cakes';
import { gsap } from '../utils/animations';

export default function SplashScreen({ onFinish }) {
  const overlayRef = useRef(null);
  const orb1Ref = useRef(null);
  const orb2Ref = useRef(null);
  const lettersRef = useRef([]);
  const barRef = useRef(null);

  const brandChars = STORE_CONFIG.brandName.split('');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(orb1Ref.current, {
        x: 24,
        y: -18,
        scale: 1.12,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to(orb2Ref.current, {
        x: -20,
        y: 20,
        scale: 1.08,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      const tl = gsap.timeline({
        onComplete: () => {
          onFinish();
        },
      });

      tl.fromTo(
        lettersRef.current,
        { opacity: 0, y: 30, rotationX: -60, scale: 0.85 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.045,
          ease: 'back.out(1.8)',
        }
      )
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.85, ease: 'power2.inOut' },
          '-=0.3'
        )
        .to(overlayRef.current, {
          yPercent: -100,
          opacity: 0.95,
          duration: 0.6,
          ease: 'power4.inOut',
          delay: 0.15,
        });
    });

    return () => ctx.revert();
  }, [onFinish]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex flex-col items-center sm:justify-center overflow-hidden bg-gradient-to-br from-[#FFF1F6] via-[#FFF9FB] to-[#FFEFE7] px-6 text-center"
    >
      {/* Ambient Animated Orbs */}
      <div
        ref={orb1Ref}
        className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-gradient-to-br from-pink-200/45 to-rose-300/25 blur-3xl"
      />
      <div
        ref={orb2Ref}
        className="pointer-events-none absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-gradient-to-tr from-amber-200/35 to-pink-200/35 blur-3xl"
      />

      {/* Top Spacer on Mobile so Logo sits in exact center */}
      <div className="flex-1 sm:hidden" />

      {/* Center Logo */}
      <h1
        className="relative z-10 font-logo italic font-bold text-5xl sm:text-6xl tracking-wide select-none flex items-center justify-center"
        style={{ perspective: '600px' }}
      >
        {brandChars.map((char, idx) => (
          <span
            key={idx}
            ref={(el) => (lettersRef.current[idx] = el)}
            className="inline-block bg-gradient-to-br from-[#9D174D] via-[#C8326E] to-[#E35B8E] bg-clip-text text-transparent"
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </h1>

      {/* Progress Bar: bottom on mobile, directly centered under logo on web */}
      <div className="relative z-10 flex-1 sm:flex-none flex items-end sm:items-center justify-center w-full pb-10 sm:pb-0 sm:mt-7">
        <div className="w-48 sm:w-52 h-1.5 rounded-full bg-brand-pill/80 overflow-hidden">
          <div
            ref={barRef}
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-brand via-brand-light to-amber-300"
          />
        </div>
      </div>
    </div>
  );
}
