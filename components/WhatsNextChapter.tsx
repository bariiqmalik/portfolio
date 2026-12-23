'use client';

import { useRef } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '@/lib/data/portfolio';
import { useChapterMotion } from '@/lib/motion/useChapterMotion';
import styles from './WhatsNextChapter.module.scss';

export default function WhatsNextChapter() {
  const ref = useRef<HTMLElement | null>(null);
  useChapterMotion(ref);

  return (
    <section id="contact" ref={ref} className={styles.section} aria-labelledby="next-heading">
      <div className={styles.amberGlow} aria-hidden="true" />
      <div className={styles.wrap}>
        <div className={styles.topRow} data-reveal>
          <span className={styles.eyebrow}>
            <strong>05</strong> / THE NEXT CHAPTER
          </span>
        </div>

        <h2 id="next-heading" className={styles.heading} data-reveal>
          Something great starts
          <br />
          <em>with a hello.</em>
        </h2>

        <div className={styles.grid} data-reveal>
          <div className={styles.left}>
            <p className={styles.copy}>
              I&apos;m open to internships, part-time development opportunities, and collaborative
              software projects where I can contribute to real products and learn from strong
              engineers.
            </p>
            <div className={styles.actions}>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.pillBtn}
              >
                Connect on LinkedIn
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.lineBtn}
              >
                View GitHub
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.lineBtn}
              >
                Instagram (@12.26bm)
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>

          <ul className={styles.oppList} aria-label="Target opportunities">
            {PROFILE.opportunities.map((role, idx) => (
              <li key={role}>
                <span>0{idx + 1}</span>
                <strong>{role}</strong>
              </li>
            ))}
          </ul>
        </div>

        <footer className={styles.footer}>
          <span className={styles.footName}>
            {PROFILE.fullName} · {PROFILE.university} ({PROFILE.duration})
          </span>
          <div className={styles.footLinks}>
            <a href="/llms.txt">llms.txt</a>
            <a href="/ai.md">ai.md</a>
            <a href="/sitemap.xml">sitemap</a>
            <a href="#top" className={styles.topBtn}>
              Top <ArrowUp size={12} aria-hidden="true" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
