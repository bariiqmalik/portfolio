'use client';

import { useRef } from 'react';
import { CERTIFICATIONS, PROFILE, TIMELINE } from '@/lib/data/portfolio';
import { useChapterMotion } from '@/lib/motion/useChapterMotion';
import styles from './CuriosityChapter.module.scss';

const REAL_STATS = [
  {
    value: '05',
    suffix: '.',
    label: 'Independent software builds across web, systems, algorithms, and civic tech',
  },
  {
    value: '05',
    suffix: '+',
    label: 'Languages practiced: C/C++20, Java 17, Python, JavaScript, and TypeScript',
  },
  {
    value: '02',
    suffix: '.',
    label: 'Forage industry simulations completed (Tata & Deloitte Australia, March 2026)',
  },
];

export default function CuriosityChapter() {
  const ref = useRef<HTMLElement | null>(null);
  useChapterMotion(ref);

  return (
    <section id="journey" ref={ref} className={styles.section} aria-labelledby="journey-heading">
      <div className={styles.wrap}>
        <div className={styles.topRow} data-reveal>
          <span className={styles.eyebrow}>
            <strong>04</strong> / THE JOURNEY SO FAR
          </span>
        </div>

        <h2 id="journey-heading" className={styles.heading} data-reveal>
          Steady progress,
          <br />
          <em>measured by what ships.</em>
        </h2>

        {/* Monumental editorial numbers — 100% real, verifiable counts */}
        <div className={styles.statsRow} data-reveal>
          {REAL_STATS.map((stat) => (
            <div key={stat.label} className={styles.statItem}>
              <p className={styles.statNum}>
                {stat.value}
                <span className={styles.statAccent}>{stat.suffix}</span>
              </p>
              <p className={styles.statLabel}>{stat.label}</p>
            </div>
          ))}
        </div>

        <div className={styles.storySplit}>
          <div className={styles.eduSummary} data-reveal>
            <p className={styles.eduLabel}>Education</p>
            <h3>{PROFILE.university}</h3>
            <p className={styles.eduDegree}>{PROFILE.degree}</p>
            <p className={styles.eduDate}>
              {PROFILE.duration} · {PROFILE.location}
            </p>
            <p className={styles.eduAreas}>{PROFILE.academicAreas.join(' · ')}</p>

            <div className={styles.certs}>
              <p className={styles.certsLabel}>Certifications · March 2026</p>
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id} className={styles.certRow}>
                  <strong>{cert.title}</strong>
                  <span>
                    {cert.issuer} · {cert.platform}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <ol className={styles.timeline} aria-label="Education and engineering timeline">
            {TIMELINE.map((item) => (
              <li key={item.id} className={styles.tRow} data-reveal>
                <span className={styles.tPeriod}>{item.period}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
