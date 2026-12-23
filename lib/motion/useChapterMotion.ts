'use client';

import { useEffect, type RefObject } from 'react';
import { ensureGsapRegistered, prefersReducedMotion, ScrollTrigger } from './gsap';
import { MOTION } from './tokens';

/**
 * Coordinates GSAP scroll-triggered reveals inside a chapter container.
 * Uses gsap.context() for deterministic cleanup and respects reduced-motion.
 */
export function useChapterMotion(scopeRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || prefersReducedMotion()) return;

    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      // Masked line/block reveals
      const lineTargets = scope.querySelectorAll<HTMLElement>('[data-reveal-line]');
      if (lineTargets.length > 0) {
        gsap.fromTo(
          lineTargets,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: MOTION.duration.textReveal,
            ease: MOTION.ease.cinematic,
            stagger: MOTION.stagger.default,
            scrollTrigger: {
              trigger: scope,
              start: MOTION.scroll.revealStart,
              once: true,
            },
          }
        );
      }

      // Soft upward fade reveals
      const blockTargets = scope.querySelectorAll<HTMLElement>('[data-reveal]');
      blockTargets.forEach((el, index) => {
        gsap.fromTo(
          el,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.92,
            ease: 'power4.out',
            delay: Math.min(index * 0.045, 0.18),
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // Cinematic media clip-path reveal + subtle scale settle
      const mediaTargets = scope.querySelectorAll<HTMLElement>('[data-reveal-media]');
      mediaTargets.forEach((el) => {
        const inner = el.querySelector<HTMLElement>('img');
        gsap.fromTo(
          el,
          { clipPath: 'inset(10% 0% 0% 0% round 4px)', opacity: 0.72 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 4px)',
            opacity: 1,
            duration: MOTION.duration.cinematic,
            ease: MOTION.ease.cinematic,
            scrollTrigger: {
              trigger: el,
              start: MOTION.scroll.mediaStart,
              once: true,
            },
          }
        );
        if (inner) {
          gsap.fromTo(
            inner,
            { scale: 1.07 },
            {
              scale: 1,
              duration: MOTION.duration.cinematic + 0.2,
              ease: MOTION.ease.editorial,
              scrollTrigger: {
                trigger: el,
                start: MOTION.scroll.mediaStart,
                once: true,
              },
            }
          );
        }
      });

      // Subtle scrubbed parallax
      const parallaxTargets = scope.querySelectorAll<HTMLElement>('[data-parallax]');
      parallaxTargets.forEach((el) => {
        const speed = Number(el.dataset.parallax || 32);
        gsap.fromTo(
          el,
          { y: -speed * 0.5 },
          {
            y: speed * 0.5,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section') || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, scope);

    return () => {
      ctx.revert();
    };
  }, [scopeRef]);
}

export function refreshScrollTriggers() {
  if (typeof window !== 'undefined') {
    ScrollTrigger.refresh();
  }
}
