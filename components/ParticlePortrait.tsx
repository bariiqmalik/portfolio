'use client';

import { useEffect, useRef } from 'react';
import { useMotionPreference } from './MotionContext';
import styles from './ParticlePortrait.module.scss';

interface ParticlePortraitProps {
  src: string;
  alt: string;
  scrollScopeRef?: React.RefObject<HTMLElement | null>;
}

interface Particle {
  ox: number; // origin x (normalized canvas px)
  oy: number; // origin y
  vx: number; // horizontal drift velocity factor
  vy: number; // vertical drift velocity factor
  seed: number; // random phase/delay (0..1)
  threshold: number; // scroll progress at which this particle detaches
  size: number;
  r: number;
  g: number;
  b: number;
  a: number;
  edgeBoost: number;
}

export default function ParticlePortrait({ src, alt, scrollScopeRef }: ParticlePortraitProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || !motionEnabled) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: false });
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    let particles: Particle[] = [];
    let currentProgress = 0;
    let targetProgress = 0;
    let logicalW = 0;
    let logicalH = 0;
    let isLoaded = false;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';

    const buildParticles = () => {
      if (!isLoaded || !container || !canvas) return;
      const rect = container.getBoundingClientRect();
      const w = Math.max(200, Math.floor(rect.width));
      const h = Math.max(200, Math.floor(rect.height));
      if (w === logicalW && h === logicalH && particles.length > 0) return;

      logicalW = w;
      logicalH = h;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Draw image onto an offscreen canvas with "contain" fit anchored bottom-center
      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const offCtx = off.getContext('2d', { willReadFrequently: true });
      if (!offCtx) return;

      const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
      const boxAspect = w / Math.max(1, h);
      let drawW = w;
      let drawH = h;
      let drawX = 0;
      let drawY = 0;

      if (imgAspect > boxAspect) {
        drawW = w;
        drawH = w / imgAspect;
        drawX = 0;
        drawY = Math.max(0, (h - drawH) * 0.08);
      } else {
        drawH = h;
        drawW = h * imgAspect;
        drawX = (w - drawW) * 0.5;
        drawY = 0;
      }

      offCtx.clearRect(0, 0, w, h);
      offCtx.drawImage(img, drawX, drawY, drawW, drawH);

      const data = offCtx.getImageData(0, 0, w, h).data;
      const isMobile = window.innerWidth < 700;
      const step = isMobile ? 4 : 3; // crisp density with smooth 60fps
      const next: Particle[] = [];

      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const idx = (y * w + x) * 4;
          const alpha = data[idx + 3];
          if (alpha < 42) continue;

          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];

          // Subtle monochrome warm-ivory grading matched to #F3EDE4 / #D96B2B
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const rand = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
          const frac = rand - Math.floor(rand);

          // Tight threshold spread so dissolve starts immediately and finishes briskly
          const normY = y / Math.max(1, h);
          const normDistX = Math.abs(x / Math.max(1, w) - 0.5) * 2;
          const threshold = Math.max(
            0,
            Math.min(0.32, normY * 0.18 + (1 - normDistX) * 0.08 + frac * 0.08)
          );

          // Brisk outward & upward scatter
          const side = x < w * 0.5 ? -1 : 1;
          const vx = (side * (0.45 + normDistX * 1.1) + (frac - 0.5) * 1.05) * (isMobile ? 120 : 195);
          const vy = -(0.6 + (1 - normY) * 0.95 + frac * 0.65) * (isMobile ? 150 : 235);

          // Subtle brushed sage-silver spark particles while dissolving
          const isAccentSpark = frac > 0.87 && lum > 0.22;
          const pr = isAccentSpark ? 200 : Math.min(255, Math.round(lum * 240 + 10));
          const pg = isAccentSpark ? 211 : Math.min(255, Math.round(lum * 236 + 10));
          const pb = isAccentSpark ? 197 : Math.min(255, Math.round(lum * 228 + 8));

          next.push({
            ox: x,
            oy: y,
            vx,
            vy,
            seed: frac,
            threshold,
            size: step * (isMobile ? 0.95 : 0.88),
            r: pr,
            g: pg,
            b: pb,
            a: alpha / 255,
            edgeBoost: isAccentSpark ? 1 : 0,
          });
        }
      }

      particles = next;
    };

    const readScroll = () => {
      const scopeEl = scrollScopeRef?.current;
      if (scopeEl) {
        const rect = scopeEl.getBoundingClientRect();
        // Complete dissolve within the first ~52% of the hero viewport height
        const totalTravel = Math.max(280, window.innerHeight * 0.52);
        const p = Math.max(0, Math.min(1, -rect.top / totalTravel));
        targetProgress = p;
        return;
      }
      const heroHeight = Math.max(280, window.innerHeight * 0.52);
      const p = Math.max(0, Math.min(1, window.scrollY / heroHeight));
      targetProgress = p;
    };

    const drawFrame = () => {
      if (cancelled) return;
      rafId = requestAnimationFrame(drawFrame);

      // Responsive tracking locked tightly to scroll without dragging behind
      currentProgress += (targetProgress - currentProgress) * 0.24;
      if (!isLoaded || particles.length === 0) return;

      // Skip heavy draw once fully dissolved past viewport
      if (currentProgress > 0.985 && targetProgress >= 0.985) {
        ctx.clearRect(0, 0, logicalW, logicalH);
        return;
      }

      ctx.clearRect(0, 0, logicalW, logicalH);

      // Crisp original PNG only at the very top (< 0.008)
      if (currentProgress < 0.008) {
        const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
        const boxAspect = logicalW / Math.max(1, logicalH);
        let drawW = logicalW;
        let drawH = logicalH;
        let drawX = 0;
        let drawY = 0;
        if (imgAspect > boxAspect) {
          drawH = logicalW / imgAspect;
          drawY = Math.max(0, (logicalH - drawH) * 0.08);
        } else {
          drawW = logicalH * imgAspect;
          drawX = (logicalW - drawW) * 0.5;
        }
        ctx.globalAlpha = 1;
        ctx.drawImage(img, drawX, drawY, drawW, drawH);
        return;
      }

      const len = particles.length;
      for (let i = 0; i < len; i++) {
        const p = particles[i];
        const local = Math.max(
          0,
          Math.min(1, (currentProgress - p.threshold * 0.48) / (1 - p.threshold * 0.45))
        );

        // Smooth cubic ease-out dispersion fading completely before progress = 1
        const ease = local * local * (3 - 2 * local);
        const alpha = p.a * Math.max(0, 1 - ease * 1.18);
        if (alpha <= 0.015) continue;

        const swirl = Math.sin(ease * Math.PI * 2 + p.seed * 6.28) * ease * 18;
        const px = p.ox + p.vx * ease + swirl;
        const py = p.oy + p.vy * ease;
        const sz = p.size * (p.edgeBoost ? 1 + ease * 0.45 : 1 - ease * 0.35);

        ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${alpha.toFixed(3)})`;
        ctx.fillRect(px, py, sz, sz);
      }
    };

    img.onload = () => {
      if (cancelled) return;
      isLoaded = true;
      buildParticles();
      readScroll();
    };
    img.src = src;

    const onResize = () => buildParticles();
    window.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', readScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [src, motionEnabled]);

  if (!motionEnabled) {
    return (
      <div ref={containerRef} className={styles.stage}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className={styles.staticImg} />
      </div>
    );
  }

  return (
    <div ref={containerRef} className={styles.stage}>
      <canvas ref={canvasRef} className={styles.canvas} role="img" aria-label={alt} />
    </div>
  );
}
