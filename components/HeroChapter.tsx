'use client';

import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Instagram } from 'lucide-react';
import { PROFILE } from '@/lib/data/portfolio';
import { ensureGsapRegistered, prefersReducedMotion } from '@/lib/motion/gsap';
import { MOTION } from '@/lib/motion/tokens';
import ParticlePortrait from './ParticlePortrait';
import styles from './HeroChapter.module.scss';

export default function HeroChapter() {
  const runwayRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const scope = runwayRef.current;
    if (!scope || prefersReducedMotion()) return;
    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: MOTION.ease.cinematic } });
      tl.fromTo(
        '[data-hero-portrait]',
        { opacity: 0, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 1.15 },
        0.04
      )
        .fromTo(
          '[data-hero-title]',
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.92, stagger: 0.08 },
          0.16
        )
        .fromTo(
          '[data-hero-fade]',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.06 },
          0.32
        );
    }, scope);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={runwayRef}
      className={styles.runway}
      aria-label="Introduction"
    >
      <div className={styles.stickyHero}>
        {/* Subtle vertical editorial grid lines (16.666% spacing) */}
        <div className={styles.gridOverlay} aria-hidden="true" />

        {/* Warm amber rim glow right behind the monochrome cutout */}
        <div className={styles.amberRim} aria-hidden="true" />

        {/* Full-height centered portrait layer dissolving smoothly at bottom & on scroll */}
        <div className={styles.portraitBackdrop} data-hero-portrait>
          <div className={styles.portraitMask}>
            <ParticlePortrait
              src="/images/hero-profile-mono.png"
              alt="Monochrome side-profile portrait of Bariq Ishtiaq Malik"
              scrollScopeRef={runwayRef}
            />
          </div>
        </div>

        {/* Continuous bottom fade scrim across the entire viewport (46% -> 98%) */}
        <div className={styles.heroFadeScrim} aria-hidden="true" />

        <div className={styles.cornerRowTop} data-hero-fade>
          <span className={styles.cornerLeft}>
            <i className={styles.dotSquare} aria-hidden="true" />
            STUDENT. BUILDER. LEARNER.
          </span>
          <span className={styles.cornerRight}>BASED IN INDIA · 2025—29</span>
        </div>

        {/* Monumental overlapping title block positioned at ~48%–88% of viewport */}
        <div className={styles.centerContent}>
          <p className={styles.kicker} data-hero-fade>
            A HUMAN PERSPECTIVE ON CODE
          </p>

          <h1 className={styles.nameTitle}>
            <span className={styles.mask}>
              <span data-hero-title>
                Bariq <em>Malik</em>
              </span>
            </span>
          </h1>

          <p className={styles.subtitle} data-hero-fade>
            I build full-stack web apps, C++20 graph engines, and Java systems at{' '}
            {PROFILE.university}.
          </p>

          <div className={styles.ctaRow} data-hero-fade>
            <a href="#work" className={styles.pillCta}>
              <span>Explore my work</span>
              <ArrowDown size={13} strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a href="#contact" className={styles.underlineCta}>
              <span>Start a conversation</span>
              <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.igChip}
            >
              <Instagram size={13} strokeWidth={1.7} aria-hidden="true" />
              <span>@12.26bm</span>
            </a>
          </div>
        </div>

        <div className={styles.cornerRowBottom} data-hero-fade>
          <span>
            <strong>01</strong> / PRESENCE
          </span>
          <span className={styles.bottomRight}>
            WEB &nbsp;/&nbsp; ALGORITHMS &nbsp;/&nbsp; SYSTEMS
          </span>
        </div>
      </div>
    </section>
  );
}
