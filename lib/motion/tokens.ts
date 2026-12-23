/**
 * Centralized motion tokens for THE DIGITAL JOURNEY.
 * Clear separation of responsibilities:
 * - GSAP + ScrollTrigger: master entrance, chapter scroll reveals, parallax, masked headings.
 * - Framer Motion: isolated component UI interactions (menu drawer, project modal, hover micro-states).
 */
export const MOTION = {
  duration: {
    micro: 0.2,
    ui: 0.36,
    textReveal: 0.78,
    cinematic: 1.05,
  },
  ease: {
    editorial: 'power3.out',
    cinematic: 'expo.out',
    smooth: 'power2.inOut',
    framerEditorial: [0.22, 1, 0.36, 1] as const,
    framerSnappy: [0.2, 0, 0, 1] as const,
  },
  stagger: {
    tight: 0.06,
    default: 0.1,
    relaxed: 0.14,
  },
  scroll: {
    revealStart: 'top 84%',
    mediaStart: 'top 88%',
  },
} as const;
