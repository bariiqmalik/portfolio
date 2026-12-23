'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useChapterMotion } from '@/lib/motion/useChapterMotion';
import SacredGeometryCanvas, { type GeometryMode } from './SacredGeometryCanvas';
import styles from './BeginningChapter.module.scss';

const PERSPECTIVES = [
  {
    id: 'build' as GeometryMode,
    index: '01',
    label: 'Build',
    motifLabel: '4D TESSERACT · STRUCTURE',
    headline: 'Give an idea structure.',
    description:
      'Responsive interfaces and full-stack web products built with React 19, Next.js 15, TypeScript, Supabase, and PostgreSQL.',
  },
  {
    id: 'solve' as GeometryMode,
    index: '02',
    label: 'Solve',
    motifLabel: 'FIBONACCI LATTICE · ALGORITHMS',
    headline: 'Understand what runs underneath.',
    description:
      'Graph theory, Minimum Spanning Trees, custom heaps, DSU, Dijkstra, and 0/1 Knapsack implemented in C++20 and Java 17.',
  },
  {
    id: 'automate' as GeometryMode,
    index: '03',
    label: 'Automate',
    motifLabel: 'TORUS KNOT (3,5) · WORKFLOWS',
    headline: 'Remove repetitive friction.',
    description:
      'Practical Python pipelines with Selenium, OAuth, Gmail API integration, and disciplined AI-assisted development workflows.',
  },
] as const;

export default function BeginningChapter() {
  const ref = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  useChapterMotion(ref);

  const active = PERSPECTIVES[activeIdx];

  return (
    <section id="about" ref={ref} className={styles.section} aria-labelledby="about-heading">
      <div className={styles.wrap}>
        <div className={styles.topBar} data-reveal>
          <span className={styles.eyebrow}>
            <strong>01</strong> / THE PERSON BEHIND THE WORK
          </span>
        </div>

        <div className={styles.grid}>
          {/* Left column: Nested wireframe square graphic + ivory perspective switcher */}
          <div className={styles.leftCol} data-reveal>
            <div className={styles.leftMeta}>
              <span>THREE DISCIPLINES. ONE PERSPECTIVE.</span>
              <span className={styles.counter}>{active.index} / 03</span>
            </div>

            <div className={styles.motifStage}>
              <div className={styles.motifGlow} aria-hidden="true" />
              <SacredGeometryCanvas mode={active.id} />
            </div>

            <p className={styles.motifCaption}>{active.motifLabel}</p>

            <div className={styles.tabs} role="tablist" aria-label="Engineering perspectives">
              {PERSPECTIVES.map((item, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`${styles.tab} ${isSelected ? styles.tabActive : ''}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div className={styles.tabDetail} aria-live="polite">
              <h3>{active.headline}</h3>
              <p>{active.description}</p>
            </div>
          </div>

          {/* Right column: Editorial serif statement & concise story */}
          <div className={styles.rightCol} data-reveal>
            <h2 id="about-heading" className={styles.statement}>
              Fundamentals are
              <br />
              the starting point.
              <br />
              <em>Working software is the point.</em>
            </h2>

            <p className={styles.lead}>
              I connect frontend craft, backend persistence, and core computer science.
            </p>

            <p className={styles.body}>
              Pursuing a B.E. in Computer Science and Engineering at Chandigarh University
              (2025—2029). Rather than stopping at lectures, I build independent software across
              education, network optimization, fashion tech, agriculture, civic infrastructure, and
              automation—and I&apos;m actively deepening my Java and systems foundations along the
              way.
            </p>

            <div className={styles.storyLinkWrap}>
              <a href="#journey" className={styles.storyLink}>
                Read my journey
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>

            <p className={styles.triad}>
              FULL-STACK MIND. &nbsp; ALGORITHMIC CURIOSITY. &nbsp; BUILDER&apos;S HABIT.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
