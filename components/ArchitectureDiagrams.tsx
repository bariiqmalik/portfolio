'use client';

import { ArrowRight } from 'lucide-react';
import styles from './ArchitectureDiagrams.module.scss';

const ARCHITECTURES = [
  {
    id: 'netopt',
    index: '01',
    title: 'NetOpt — C++20 Graph Pipeline',
    nodes: [
      { label: 'Input Topology', sub: 'Nodes & Cable Costs' },
      { label: 'CSR Graph', sub: 'Compact Adjacency' },
      { label: 'Prim / Kruskal', sub: '4-ary Heap · DSU' },
      { label: 'MST & Replay', sub: 'Resilience Analysis' },
    ],
  },
  {
    id: 'kisan',
    index: '02',
    title: 'Kisan Mandi Connect — Java 17 Flow',
    nodes: [
      { label: 'Market & Crop', sub: 'Prices & Distances' },
      { label: 'Dijkstra Path', sub: 'Transport Cost' },
      { label: '0/1 Knapsack', sub: 'Cargo Optimization' },
      { label: 'Top-K Heap', sub: 'Profit Ranking' },
    ],
  },
  {
    id: 'cityfix',
    index: '03',
    title: 'CityFix — Spring Boot Dispatch',
    nodes: [
      { label: 'Citizen Report', sub: 'REST Endpoint' },
      { label: 'SQL Store', sub: 'JDBC Persistence' },
      { label: 'Urgency Score', sub: 'Dynamic Weighting' },
      { label: 'Binary Max-Heap', sub: 'Priority Dispatch' },
    ],
  },
];

export default function ArchitectureDiagrams() {
  return (
    <div className={styles.wrap} data-reveal>
      <div className={styles.header}>
        <span className={styles.label}>System Architecture</span>
        <h3 className={styles.title}>How data moves through each engine.</h3>
      </div>

      <div className={styles.list}>
        {ARCHITECTURES.map((arch) => (
          <div key={arch.id} className={styles.row}>
            <div className={styles.rowHead}>
              <span className={styles.idx}>{arch.index}</span>
              <h4>{arch.title}</h4>
            </div>

            <div className={styles.flow}>
              {arch.nodes.map((node, i) => (
                <div key={node.label} className={styles.stepWrap}>
                  <div className={styles.node}>
                    <strong>{node.label}</strong>
                    <span>{node.sub}</span>
                  </div>
                  {i < arch.nodes.length - 1 && (
                    <ArrowRight size={14} strokeWidth={1.5} className={styles.arrow} aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
