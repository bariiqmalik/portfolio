'use client';

import { useEffect, useRef } from 'react';
import { useMotionPreference } from './MotionContext';
import styles from './SacredGeometryCanvas.module.scss';

export type GeometryMode = 'build' | 'solve' | 'automate';

interface Props {
  mode: GeometryMode;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Vec4 {
  x: number;
  y: number;
  z: number;
  w: number;
}

function buildTesseract(): { verts: Vec4[]; edges: [number, number][] } {
  const verts: Vec4[] = [];
  for (let i = 0; i < 16; i++) {
    verts.push({
      x: i & 1 ? 1 : -1,
      y: i & 2 ? 1 : -1,
      z: i & 4 ? 1 : -1,
      w: i & 8 ? 1 : -1,
    });
  }
  const edges: [number, number][] = [];
  for (let i = 0; i < 16; i++) {
    for (let j = i + 1; j < 16; j++) {
      const diff = i ^ j;
      if (diff && (diff & (diff - 1)) === 0) {
        edges.push([i, j]);
      }
    }
  }
  return { verts, edges };
}

function buildFibonacciSphere(count = 110): { verts: Vec3[]; edges: [number, number][] } {
  const verts: Vec3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    verts.push({
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
    });
  }
  const edges: [number, number][] = [];
  const maxDistSq = 0.44 * 0.44;
  for (let i = 0; i < count; i++) {
    for (let j = i + 1; j < count; j++) {
      const dx = verts[i].x - verts[j].x;
      const dy = verts[i].y - verts[j].y;
      const dz = verts[i].z - verts[j].z;
      if (dx * dx + dy * dy + dz * dz < maxDistSq) {
        edges.push([i, j]);
      }
    }
  }
  return { verts, edges };
}

function buildTorusKnot(steps = 180, p = 3, q = 5): Vec3[] {
  const pts: Vec3[] = [];
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const r = 0.56 + 0.25 * Math.cos(q * t);
    pts.push({
      x: r * Math.cos(p * t),
      y: r * Math.sin(p * t),
      z: 0.34 * Math.sin(q * t),
    });
  }
  return pts;
}

const TESSERACT = buildTesseract();
const FIB_SPHERE = buildFibonacciSphere(108);
const TORUS_KNOT = buildTorusKnot(200, 3, 5);

export default function SacredGeometryCanvas({ mode }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<GeometryMode>(mode);
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;
    let w = 0;
    let h = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;
    let isVisible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(200, rect.width);
      h = Math.max(200, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });

    const rotate3D = (v: Vec3, ax: number, ay: number, az: number): Vec3 => {
      const cx = Math.cos(ax);
      const sx = Math.sin(ax);
      const y1 = v.y * cx - v.z * sx;
      const z1 = v.y * sx + v.z * cx;

      const cy = Math.cos(ay);
      const sy = Math.sin(ay);
      const x2 = v.x * cy + z1 * sy;
      const z2 = -v.x * sy + z1 * cy;

      const cz = Math.cos(az);
      const sz = Math.sin(az);
      return {
        x: x2 * cz - y1 * sz,
        y: x2 * sz + y1 * cz,
        z: z2,
      };
    };

    const project = (v: Vec3, scale: number, fov = 3.2) => {
      const factor = fov / (fov - v.z);
      return {
        x: w * 0.5 + v.x * scale * factor,
        y: h * 0.5 + v.y * scale * factor,
        depth: factor,
        z: v.z,
      };
    };

    const drawTesseract = (t: number, scale: number) => {
      const aXW = t * 0.55 + smoothPX * 0.55;
      const aYZ = t * 0.36 + smoothPY * 0.45;
      const aZW = t * 0.28;

      const projected = TESSERACT.verts.map((v) => {
        // Rotate 4D XW plane
        const x1 = v.x * Math.cos(aXW) - v.w * Math.sin(aXW);
        const w1 = v.x * Math.sin(aXW) + v.w * Math.cos(aXW);
        // Rotate 4D ZW plane
        const z1 = v.z * Math.cos(aZW) - w1 * Math.sin(aZW);
        const w2 = v.z * Math.sin(aZW) + w1 * Math.cos(aZW);
        // Rotate 4D YZ plane
        const y2 = v.y * Math.cos(aYZ) - z1 * Math.sin(aYZ);
        const z2 = v.y * Math.sin(aYZ) + z1 * Math.cos(aYZ);

        // Stereographic projection 4D -> 3D
        const wDist = 2.65;
        const p4 = wDist / (wDist - w2);
        const v3: Vec3 = { x: x1 * p4 * 0.62, y: y2 * p4 * 0.62, z: z2 * p4 * 0.62 };
        return { ...project(v3, scale, 3.6), w: w2 };
      });

      // Subtle outer orbital calibration ring
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.5, scale * 1.18, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(243, 237, 228, 0.08)';
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Draw 32 edges depth-colored
      for (const [i, j] of TESSERACT.edges) {
        const a = projected[i];
        const b = projected[j];
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.08, Math.min(0.88, 0.34 + avgZ * 0.38));
        const isInner = Math.abs(i - j) === 8;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = isInner
          ? `rgba(200, 211, 197, ${(alpha * 0.95).toFixed(3)})`
          : `rgba(240, 236, 228, ${(alpha * 0.72).toFixed(3)})`;
        ctx.lineWidth = isInner ? 1.15 : 0.8;
        ctx.stroke();
      }

      // Draw glowing vertex nodes
      for (const p of projected) {
        const r = Math.max(1.3, 2.5 * p.depth);
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = p.w > 0 ? '#E8EEE5' : '#C8D3C5';
        ctx.fill();
      }
    };

    const drawFibonacciSphere = (t: number, scale: number) => {
      const ax = 0.25 + smoothPY * 0.45 + Math.sin(t * 0.3) * 0.14;
      const ay = t * 0.42 + smoothPX * 0.65;
      const az = t * 0.08;

      const projected = FIB_SPHERE.verts.map((v) =>
        project(rotate3D(v, ax, ay, az), scale * 0.92, 3.2)
      );

      // Draw proximity mesh
      const pulsePhase = t * 2.2;
      for (let eIdx = 0; eIdx < FIB_SPHERE.edges.length; eIdx++) {
        const [i, j] = FIB_SPHERE.edges[eIdx];
        const a = projected[i];
        const b = projected[j];
        const avgZ = (a.z + b.z) * 0.5;
        if (avgZ < -0.65) continue;

        const baseAlpha = Math.max(0.05, Math.min(0.65, 0.22 + avgZ * 0.35));
        const wave = Math.sin(pulsePhase - i * 0.16);
        const isLit = wave > 0.92;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = isLit
          ? `rgba(200, 211, 197, ${Math.min(0.95, baseAlpha + 0.45).toFixed(3)})`
          : `rgba(240, 236, 228, ${(baseAlpha * 0.62).toFixed(3)})`;
        ctx.lineWidth = isLit ? 1.35 : 0.65;
        ctx.stroke();
      }

      // Nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        if (p.z < -0.78) continue;
        const glow = Math.sin(pulsePhase - i * 0.16) > 0.9;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glow ? 2.8 : 1.55 * p.depth, 0, Math.PI * 2);
        ctx.fillStyle = glow
          ? '#E8EEE5'
          : `rgba(200, 211, 197, ${Math.max(0.2, 0.45 + p.z * 0.4).toFixed(3)})`;
        ctx.fill();
      }
    };

    const drawTorusKnot = (t: number, scale: number) => {
      const ax = 0.55 + smoothPY * 0.45 + Math.sin(t * 0.45) * 0.18;
      const ay = t * 0.36 + smoothPX * 0.55;
      const az = t * 0.18;

      const pts = TORUS_KNOT.map((v) => project(rotate3D(v, ax, ay, az), scale * 1.12, 3.0));
      const len = pts.length;

      // Secondary ghost echo ribbon for architectural depth
      for (let i = 0; i < len; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % len];
        const norm = (i / len + t * 0.12) % 1;
        const spark = Math.pow(Math.max(0, Math.sin(norm * Math.PI * 2)), 8);
        const alpha = Math.max(0.12, Math.min(0.95, 0.28 + ((a.z + b.z) * 0.5) * 0.55 + spark * 0.4));

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle =
          spark > 0.25
            ? `rgba(232, 238, 229, ${alpha.toFixed(3)})`
            : `rgba(200, 211, 197, ${(alpha * 0.65).toFixed(3)})`;
        ctx.lineWidth = spark > 0.25 ? 2.0 : 1.0;
        ctx.stroke();
      }

      // Cross-harmonic chords connecting every 5th point for mesmerizing geometry
      for (let i = 0; i < len; i += 5) {
        const a = pts[i];
        const b = pts[(i + 40) % len];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = 'rgba(200, 211, 197, 0.1)';
        ctx.lineWidth = 0.55;
        ctx.stroke();
      }

      // Orbiting signal nodes traveling along the torus knot
      for (let k = 0; k < 5; k++) {
        const idx = Math.floor(((t * 0.12 + k / 5) % 1) * len);
        const p = pts[idx];
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.4 * p.depth, 0, Math.PI * 2);
        ctx.fillStyle = '#E8EEE5';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, 8 * p.depth, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(200, 211, 197, 0.35)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    };

    const render = () => {
      if (motionEnabled) {
        rafId = requestAnimationFrame(render);
      }
      if (!isVisible) return;

      smoothPX += (pointerX - smoothPX) * 0.035;
      smoothPY += (pointerY - smoothPY) * 0.035;
      if (motionEnabled) {
        time += 0.011;
      }

      ctx.clearRect(0, 0, w, h);

      // Keep every 3D structure comfortably inside narrow mobile screens (e.g. iPhone 13)
      const isNarrow = w < 420;
      const scale = Math.min(w, h) * (isNarrow ? 0.28 : 0.36);
      const activeMode = modeRef.current;

      if (activeMode === 'build') {
        drawTesseract(time, scale);
      } else if (activeMode === 'solve') {
        drawFibonacciSphere(time, scale);
      } else {
        drawTorusKnot(time, scale);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [motionEnabled, mode]);

  return (
    <canvas
      ref={canvasRef}
      className={styles.canvas}
      role="img"
      aria-label={
        mode === 'build'
          ? 'Interactive 4D tesseract hypercube wireframe rotating in 3D space'
          : mode === 'solve'
            ? 'Interactive 3D Fibonacci geodesic lattice sphere with pulsing nodes'
            : 'Interactive 3D parametric (3,5) torus knot mathematical curve'
      }
    />
  );
}
