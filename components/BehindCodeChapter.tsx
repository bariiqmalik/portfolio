'use client';

import { useRef, useState } from 'react';
import { PROJECTS, SKILL_CATEGORIES } from '@/lib/data/portfolio';
import { useChapterMotion } from '@/lib/motion/useChapterMotion';
import AlgorithmPlayground from './AlgorithmPlayground';
import ArchitectureDiagrams from './ArchitectureDiagrams';
import styles from './BehindCodeChapter.module.scss';

const STEPS = [
  {
    index: '01',
    title: 'Understand the problem',
    body: 'Start by stripping away surface noise—clarifying inputs, constraints, data flow, and what a dependable solution actually needs to do.',
  },
  {
    index: '02',
    title: 'Shape the structure',
    body: 'Choose data structures, schemas, and interfaces intentionally: CSR graphs and heaps when efficiency matters, clean SQL and RLS when state matters.',
  },
  {
    index: '03',
    title: 'Build, test & refine',
    body: 'Ship working code early, write unit checks like JUnit 5 where appropriate, use AI tools openly to move faster, and keep owning every line.',
  },
] as const;

const SNIPPETS = PROJECTS.filter((p) => Boolean(p.codeSnippet));

export default function BehindCodeChapter() {
  const ref = useRef<HTMLElement | null>(null);
  const [activeId, setActiveId] = useState(SNIPPETS[0]?.id || '');

  useChapterMotion(ref);

  const current = SNIPPETS.find((p) => p.id === activeId) || SNIPPETS[0];

  return (
    <section id="approach" ref={ref} className={styles.section} aria-labelledby="approach-heading">
      <div className={styles.wrap}>
        <div className={styles.topRow} data-reveal>
          <span className={styles.eyebrow}>
            <strong>03</strong> / HOW I THINK &amp; WORK
          </span>
        </div>

        <div className={styles.headingWrap} data-reveal>
          <h2 id="approach-heading" className={styles.heading}>
            Good code feels calm
            <br />
            <em>before you read it.</em>
          </h2>
        </div>

        {/* Vertical 3-step editorial process stepper */}
        <ol className={styles.stepper} data-reveal>
          {STEPS.map((s) => (
            <li key={s.index} className={styles.step}>
              <span className={styles.stepNum}>{s.index}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <AlgorithmPlayground />

        <ArchitectureDiagrams />

        {/* Minimal code excerpt switcher */}
        {current?.codeSnippet && (
          <div className={styles.codeSection} data-reveal>
            <div className={styles.codeHeader}>
              <div className={styles.tabs} role="tablist" aria-label="Code excerpts">
                {SNIPPETS.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={proj.id === current.id}
                    className={`${styles.tab} ${proj.id === current.id ? styles.tabActive : ''}`}
                    onClick={() => setActiveId(proj.id)}
                  >
                    {proj.codeSnippet?.language} · {proj.shortTitle}
                  </button>
                ))}
              </div>
              <span className={styles.filename}>{current.codeSnippet.filename}</span>
            </div>

            <pre className={styles.pre}>
              <code>{current.codeSnippet.code}</code>
            </pre>
            <p className={styles.codeCap}>{current.codeSnippet.caption}</p>
          </div>
        )}

        {/* Crisp Technical Index */}
        <div className={styles.stackWrap} data-reveal>
          <p className={styles.stackLabel}>Technical Toolkit</p>
          <div className={styles.stackTable}>
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id} className={styles.stackRow}>
                <span className={styles.catIdx}>{cat.index}</span>
                <h4>{cat.title}</h4>
                <p>{cat.items.map((i) => i.name).join(' · ')}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
