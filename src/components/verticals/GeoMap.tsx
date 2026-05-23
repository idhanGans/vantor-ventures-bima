"use client";

import styles from "./GeoMap.module.css";

const MARKERS = [
  { id: 1, name: "North America", x: "20%", y: "35%", stat: "Top Market" },
  { id: 2, name: "Europe", x: "50%", y: "30%", stat: "High Volume" },
  { id: 3, name: "LATAM", x: "30%", y: "60%", stat: "Rapid Growth" },
  { id: 4, name: "Asia", x: "75%", y: "40%", stat: "Emerging" },
  { id: 5, name: "Africa", x: "52%", y: "60%", stat: "Developing" },
  { id: 6, name: "Australia", x: "85%", y: "75%", stat: "Stable" },
];

export default function GeoMap() {
  return (
    <div className={styles.mapContainer}>
      <svg className={styles.svgMap} viewBox="0 0 1000 500">
        <path
          d="M150,150 Q 200,100 250,150 T 300,150 T 350,150 T 400,150 T 450,150 T 500,150 T 550,150 T 600,150 T 650,150 T 700,150 T 750,150 T 800,150"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.2"
        />
        {/* Simplified map representation for visual purposes */}
        <rect
          x="100"
          y="100"
          width="200"
          height="150"
          rx="20"
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth="1"
        />
        <rect
          x="400"
          y="80"
          width="200"
          height="120"
          rx="20"
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth="1"
        />
        <rect
          x="650"
          y="120"
          width="250"
          height="200"
          rx="20"
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth="1"
        />
      </svg>

      {MARKERS.map((m) => (
        <div
          key={m.id}
          className={styles.marker}
          style={{ left: m.x, top: m.y }}
          data-animate="fade-in"
        >
          <div className={styles.pulse} />
          <div className={styles.tooltip}>
            {m.name}: {m.stat}
          </div>
        </div>
      ))}
    </div>
  );
}
