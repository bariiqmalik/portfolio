'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Minus, Plus, X } from 'lucide-react';
import { PROJECTS } from '@/lib/data/portfolio';
import { useChapterMotion } from '@/lib/motion/useChapterMotion';
import { MOTION } from '@/lib/motion/tokens';
import type { ProjectItem } from '@/types/portfolio';
import styles from './ProjectsChapter.module.scss';

const FULLSCREEN_SHOWCASES = PROJECTS.filter((p) => Boolean(p.screenshot));
const OTHER_BUILDS = PROJECTS.filter((p) => !p.screenshot);

export default function ProjectsChapter() {
  const ref = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useChapterMotion(ref);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const idx = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
      setActiveSlide(Math.max(0, Math.min(FULLSCREEN_SHOWCASES.length - 1, idx)));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const goToSlide = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(FULLSCREEN_SHOWCASES.length - 1, index));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: 'smooth' });
    setActiveSlide(clamped);
  };

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  return (
    <section id="work" ref={ref} className={styles.section} aria-labelledby="work-heading">
      <div className={styles.introWrap}>
        <div className={styles.topRow} data-reveal>
          <span className={styles.eyebrow}>
            <strong>02</strong> / ALL WORK
          </span>
          <span className={styles.count}>03 FULL-SCREEN LIVE SLIDES · 02 REPOSITORIES</span>
        </div>

        <div className={styles.introHeader} data-reveal>
          <h2 id="work-heading" className={styles.heading}>
            Ideas are a start.
            <br />
            <em>This is the work.</em>
          </h2>

          <div className={styles.slideNav} aria-label="Full-screen project slide navigation">
            <div className={styles.slideTabs}>
              {FULLSCREEN_SHOWCASES.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  className={`${styles.slideTab} ${activeSlide === idx ? styles.slideTabActive : ''}`}
                >
                  <span>0{idx + 1}</span>
                  <strong>{proj.shortTitle}</strong>
                </button>
              ))}
            </div>

            <div className={styles.arrows}>
              <button
                type="button"
                onClick={() => goToSlide(activeSlide - 1)}
                disabled={activeSlide === 0}
                className={styles.arrowBtn}
                aria-label="Previous live project"
              >
                <ChevronLeft size={20} strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => goToSlide(activeSlide + 1)}
                disabled={activeSlide === FULLSCREEN_SHOWCASES.length - 1}
                className={styles.arrowBtn}
                aria-label="Next live project"
              >
                <ChevronRight size={20} strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal full-screen (100vw × 100svh) edge-to-edge slide track */}
      <div className={styles.trackOuter}>
        <div
          ref={trackRef}
          className={styles.horizontalTrack}
          role="region"
          aria-label="Full-screen live project showcases"
        >
          {FULLSCREEN_SHOWCASES.map((project, idx) => (
            <article key={project.id} className={styles.fullPanel}>
              <div className={styles.fullImageWrap}>
                <Image
                  src={project.screenshot!}
                  alt={`${project.title} live website high-resolution preview`}
                  fill
                  unoptimized
                  quality={100}
                  priority={idx === 0}
                  sizes="100vw"
                  className={styles.fullImg}
                />
                <div className={styles.dimOverlay} aria-hidden="true" />
              </div>

              <div className={styles.fullContent}>
                <div className={styles.fullBottomBar}>
                  <div className={styles.fullMain}>
                    <span className={styles.fullIdx}>
                      0{idx + 1} / 03 &nbsp;·&nbsp; {project.category} &nbsp;·&nbsp; {project.stack.slice(0, 4).join(' · ')}
                    </span>
                    <h3 className={styles.fullTitle}>{project.title}</h3>
                    <p className={styles.fullDesc}>{project.summary}</p>
                  </div>

                  <div className={styles.fullActions}>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.primaryBtn}
                      >
                        {project.liveLabel || 'Visit Live Site'}
                        <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.secondaryBtn}
                    >
                      GitHub <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className={styles.detailsBtn}
                    >
                      Full Case Study
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Compact expandable rows for the 3 GitHub-only builds */}
      <div className={styles.otherWrap} data-reveal>
        <p className={styles.otherLabel}>Additional Repositories</p>
        <ul className={styles.otherList}>
          {OTHER_BUILDS.map((project) => {
            const isOpen = expandedId === project.id;
            return (
              <li key={project.id} className={styles.otherRow}>
                <button
                  type="button"
                  className={styles.otherToggle}
                  onClick={() => setExpandedId(isOpen ? null : project.id)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.oIdx}>{project.index}</span>
                  <span className={styles.oTitle}>{project.title}</span>
                  <span className={styles.oCat}>{project.category}</span>
                  <span className={styles.oIcon} aria-hidden="true">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: MOTION.ease.framerEditorial }}
                      className={styles.otherExpand}
                    >
                      <div className={styles.otherInner}>
                        <p className={styles.otherDesc}>{project.summary}</p>
                        {project.contextNote && (
                          <p className={styles.otherContext}>{project.contextNote}</p>
                        )}
                        <p className={styles.otherStack}>{project.stack.join(' · ')}</p>
                        <div className={styles.otherLinks}>
                          <button
                            type="button"
                            onClick={() => setSelected(project)}
                            className={styles.detailsBtn}
                          >
                            Full details
                          </button>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.secondaryBtn}
                          >
                            GitHub <ArrowUpRight size={12} aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Slide-over Case Study Sheet */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                className={styles.sheetBackdrop}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelected(null)}
                role="presentation"
              >
                <motion.div
                  className={styles.sheet}
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ duration: 0.42, ease: MOTION.ease.framerEditorial }}
                  onClick={(e) => e.stopPropagation()}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="sheet-title"
                  data-lenis-prevent
                >
                  <div className={styles.sheetHeader}>
                    <span className={styles.eyebrow}>
                      <strong>{selected.index}</strong> / {selected.category}
                    </span>
                    <button
                      type="button"
                      className={styles.sheetClose}
                      onClick={() => setSelected(null)}
                      aria-label="Close case study"
                    >
                      Close <X size={16} />
                    </button>
                  </div>

                  <div className={styles.sheetBody}>
                    {selected.screenshot && (
                      <div className={styles.sheetImageWrap}>
                        <Image
                          src={selected.screenshot}
                          alt={`${selected.title} live website screenshot`}
                          fill
                          unoptimized
                          quality={100}
                          sizes="660px"
                          className={styles.fullImgSheet}
                        />
                      </div>
                    )}

                    <h3 id="sheet-title" className={styles.sheetTitle}>
                      {selected.title}
                    </h3>
                    <p className={styles.sheetLead}>{selected.editorialLead}</p>

                    <div className={styles.sheetBlock}>
                      <h4>Context</h4>
                      <p>{selected.problemContext}</p>
                    </div>

                    {selected.contextNote && (
                      <div className={styles.sheetNote}>{selected.contextNote}</div>
                    )}

                    <div className={styles.sheetBlock}>
                      <h4>Engineering Focus</h4>
                      <ul>
                        {selected.engineeringFocus.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.sheetBlock}>
                      <h4>Features</h4>
                      <ul>
                        {selected.features.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.sheetBlock}>
                      <h4>Technology</h4>
                      <p className={styles.sheetStack}>{selected.stack.join(' · ')}</p>
                    </div>

                    <div className={styles.sheetActions}>
                      {selected.liveUrl && (
                        <a
                          href={selected.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.primaryBtn}
                        >
                          {selected.liveLabel || 'Live Demo'}{' '}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={selected.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.secondaryBtn}
                      >
                        GitHub Repository <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
