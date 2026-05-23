"use client";

import styles from "./WaveformAnimation.module.css";

export default function WaveformAnimation() {
  return (
    <div className={styles.waveform}>
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className={styles.wave}>
        <path d="M0 50 Q 125 0 250 50 T 500 50 T 750 50 T 1000 50" />
      </svg>
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className={`${styles.wave} ${styles.wave2}`}>
        <path d="M0 50 Q 125 100 250 50 T 500 50 T 750 50 T 1000 50" />
      </svg>
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className={`${styles.wave} ${styles.wave3}`}>
        <path d="M0 50 Q 125 20 250 50 T 500 50 T 750 50 T 1000 50" />
      </svg>
    </div>
  );
}
