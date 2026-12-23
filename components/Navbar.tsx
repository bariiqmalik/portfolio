'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '@/lib/data/portfolio';
import { MOTION } from '@/lib/motion/tokens';
import styles from './Navbar.module.scss';

const NAV_ITEMS = [
  { href: '#about', id: 'about', label: 'About' },
  { href: '#work', id: 'work', label: 'Work' },
  { href: '#approach', id: 'approach', label: 'Approach' },
  { href: '#journey', id: 'journey', label: 'Journey' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateNav = () => {
      ticking = false;
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

      if (y < window.innerHeight * 0.45) {
        setActiveId('');
        return;
      }

      const probeY = window.innerHeight * 0.36;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probeY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateNav);
      }
    };

    updateNav();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <div className={styles.progressTrack} aria-hidden="true">
        <div className={styles.progressFill} style={{ transform: `scaleX(${progress})` }} />
      </div>

      <header className={styles.header}>
        <div className={styles.pill}>
          <a href="#top" className={styles.brand}>
            {PROFILE.displayName}
          </a>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className={styles.activeDot} aria-hidden="true" />}
                </a>
              );
            })}
          </nav>

          <div className={styles.right}>
            <a href="#contact" className={styles.talkBtn}>
              Let&apos;s talk
              <ArrowUpRight size={13} strokeWidth={1.65} aria-hidden="true" />
            </a>

            <button
              type="button"
              className={styles.menuBtn}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-pill-nav"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-pill-nav"
            className={styles.drawer}
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: MOTION.ease.framerEditorial }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <nav className={styles.drawerNav}>
              {[...NAV_ITEMS, { href: '#contact', id: 'contact', label: "Let's talk" }].map(
                (item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={styles.drawerLink}
                  >
                    <span className={styles.drawerIdx}>0{idx + 1}</span>
                    <span>{item.label}</span>
                  </a>
                )
              )}
            </nav>

            <div className={styles.drawerFooter}>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                GitHub <ArrowUpRight size={14} />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                LinkedIn <ArrowUpRight size={14} />
              </a>
              <a
                href={PROFILE.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                Instagram <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
