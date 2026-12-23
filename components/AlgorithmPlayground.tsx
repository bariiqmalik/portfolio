'use client';

import { useEffect, useState } from 'react';
import { Play, RotateCcw, StepForward } from 'lucide-react';
import styles from './AlgorithmPlayground.module.scss';

const MST_NODES = [
  { id: 'A', x: 12, y: 58 },
  { id: 'B', x: 30, y: 20 },
  { id: 'C', x: 48, y: 60 },
  { id: 'D', x: 64, y: 22 },
  { id: 'E', x: 86, y: 42 },
  { id: 'F', x: 74, y: 80 },
  { id: 'G', x: 28, y: 82 },
];

const MST_EDGES = [
  { from: 'A', to: 'B', weight: 4, accepted: true, order: 1 },
  { from: 'C', to: 'F', weight: 5, accepted: true, order: 2 },
  { from: 'B', to: 'D', weight: 6, accepted: true, order: 3 },
  { from: 'A', to: 'G', weight: 7, accepted: true, order: 4 },
  { from: 'D', to: 'E', weight: 8, accepted: true, order: 5 },
  { from: 'B', to: 'C', weight: 9, accepted: true, order: 6 },
  { from: 'G', to: 'C', weight: 12, accepted: false, order: 0 },
  { from: 'C', to: 'D', weight: 14, accepted: false, order: 0 },
  { from: 'E', to: 'F', weight: 15, accepted: false, order: 0 },
];

export default function AlgorithmPlayground() {
  const [tab, setTab] = useState<'attendance' | 'mst'>('attendance');

  // UniGrade Attendance Predictor live state
  const [attended, setAttended] = useState(28);
  const [total, setTotal] = useState(40);
  const [targetPct, setTargetPct] = useState(75);

  const safeAttended = Math.min(attended, total);
  const currentPct = total > 0 ? (safeAttended / total) * 100 : 0;
  const targetRatio = targetPct / 100;
  const classesNeeded =
    total === 0 || safeAttended / total >= targetRatio
      ? 0
      : Math.ceil((targetRatio * total - safeAttended) / (1 - targetRatio));
  const canSkip =
    total === 0 || safeAttended / total < targetRatio
      ? 0
      : Math.floor(safeAttended / targetRatio - total);

  // NetOpt MST Replay live state
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (step >= 6) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStep((s) => Math.min(6, s + 1)), 650);
    return () => window.clearTimeout(timer);
  }, [playing, step]);

  const activeEdges = MST_EDGES.filter((e) => e.accepted && e.order <= step);
  const totalWeight = activeEdges.reduce((sum, e) => sum + e.weight, 0);
  const latestEdge = activeEdges[activeEdges.length - 1];

  return (
    <div className={styles.wrap} data-reveal>
      <div className={styles.topBar}>
        <div>
          <span className={styles.label}>Interactive Playground</span>
          <h3 className={styles.title}>Try core project logic live.</h3>
        </div>
        <div className={styles.tabs} role="tablist" aria-label="Interactive playground demos">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'attendance'}
            className={`${styles.tab} ${tab === 'attendance' ? styles.tabActive : ''}`}
            onClick={() => setTab('attendance')}
          >
            UniGrade · Attendance
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'mst'}
            className={`${styles.tab} ${tab === 'mst' ? styles.tabActive : ''}`}
            onClick={() => setTab('mst')}
          >
            NetOpt · MST Stepper
          </button>
        </div>
      </div>

      {tab === 'attendance' ? (
        <div className={styles.grid}>
          <div className={styles.controlsCol}>
            <label className={styles.sliderRow}>
              <div className={styles.sliderHead}>
                <span>Classes Attended</span>
                <strong>{safeAttended}</strong>
              </div>
              <input
                type="range"
                min={0}
                max={total}
                value={safeAttended}
                onChange={(e) => setAttended(Number(e.target.value))}
              />
            </label>

            <label className={styles.sliderRow}>
              <div className={styles.sliderHead}>
                <span>Total Classes Held</span>
                <strong>{total}</strong>
              </div>
              <input
                type="range"
                min={1}
                max={120}
                value={total}
                onChange={(e) => {
                  const nextTotal = Number(e.target.value);
                  setTotal(nextTotal);
                  if (attended > nextTotal) setAttended(nextTotal);
                }}
              />
            </label>

            <div className={styles.targetRow}>
              <span>Target Ratio</span>
              <div className={styles.targetBtns}>
                {[75, 80, 85].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    className={`${styles.targetBtn} ${targetPct === pct ? styles.targetActive : ''}`}
                    onClick={() => setTargetPct(pct)}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.outputCol}>
            <div className={styles.bigReadout}>
              <span className={styles.readoutLabel}>Current Attendance</span>
              <p className={styles.bigNumber}>{currentPct.toFixed(1)}%</p>
            </div>

            <div className={styles.statusLine}>
              {classesNeeded > 0 ? (
                <p>
                  Attend the next <strong>{classesNeeded} consecutive class{classesNeeded === 1 ? '' : 'es'}</strong> to reach {targetPct}%.
                </p>
              ) : (
                <p>
                  Above {targetPct}% threshold — safe to miss up to <strong>{canSkip} class{canSkip === 1 ? '' : 'es'}</strong>.
                </p>
              )}
            </div>

            <div className={styles.progressBar} aria-hidden="true">
              <div className={styles.progressFill} style={{ width: `${Math.min(100, currentPct)}%` }} />
              <span className={styles.targetMarker} style={{ left: `${targetPct}%` }} />
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.grid}>
          <div className={styles.mstStage}>
            <svg viewBox="0 0 100 100" className={styles.svg} aria-label="Interactive Kruskal MST graph">
              {MST_EDGES.map((edge) => {
                const a = MST_NODES.find((n) => n.id === edge.from)!;
                const b = MST_NODES.find((n) => n.id === edge.to)!;
                const isSelected = edge.accepted && edge.order <= step;
                return (
                  <g key={`${edge.from}-${edge.to}`}>
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={isSelected ? '#C8D3C5' : 'rgba(240,236,228,0.14)'}
                      strokeWidth={isSelected ? 1.15 : 0.45}
                      strokeDasharray={isSelected ? 'none' : '1.6 1.8'}
                    />
                    <text
                      x={(a.x + b.x) / 2}
                      y={(a.y + b.y) / 2 - 2}
                      fill={isSelected ? '#E8EEE5' : '#7A766F'}
                      fontSize="3.4"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                    >
                      {edge.weight}
                    </text>
                  </g>
                );
              })}

              {MST_NODES.map((node) => (
                <g key={node.id}>
                  <circle cx={node.x} cy={node.y} r="3.6" fill="#070707" stroke="#C8D3C5" strokeWidth="0.65" />
                  <text
                    x={node.x}
                    y={node.y + 1.25}
                    fill="#F0ECE4"
                    fontSize="3.1"
                    textAnchor="middle"
                    fontFamily="var(--font-mono)"
                  >
                    {node.id}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className={styles.outputCol}>
            <div className={styles.mstStats}>
              <div>
                <span className={styles.readoutLabel}>Edges Selected</span>
                <p className={styles.medNumber}>{step} / 6</p>
              </div>
              <div>
                <span className={styles.readoutLabel}>Total Span Cost</span>
                <p className={styles.medNumber}>{totalWeight}</p>
              </div>
            </div>

            <div className={styles.statusLine}>
              {latestEdge ? (
                <p>
                  Added edge <strong>{latestEdge.from}–{latestEdge.to}</strong> (weight{' '}
                  {latestEdge.weight}) — DSU confirms no cycle created.
                </p>
              ) : (
                <p>Press Play or Step to build the Minimum Spanning Tree in sorted edge order.</p>
              )}
            </div>

            <div className={styles.mstControls}>
              <button
                type="button"
                className={styles.ctrlPrimary}
                onClick={() => {
                  if (step >= 6) setStep(0);
                  setPlaying((p) => !p);
                }}
              >
                <Play size={13} aria-hidden="true" />
                {playing ? 'Pause' : step >= 6 ? 'Replay' : 'Auto-Play'}
              </button>
              <button
                type="button"
                className={styles.ctrlBtn}
                onClick={() => {
                  setPlaying(false);
                  setStep((s) => Math.min(6, s + 1));
                }}
                disabled={step >= 6}
              >
                <StepForward size={13} aria-hidden="true" />
                Step
              </button>
              <button
                type="button"
                className={styles.ctrlBtn}
                onClick={() => {
                  setPlaying(false);
                  setStep(0);
                }}
              >
                <RotateCcw size={13} aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
