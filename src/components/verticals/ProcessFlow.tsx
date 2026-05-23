"use client";

import styles from "./ProcessFlow.module.css";

interface Step {
  number: number;
  title: string;
  description: string;
  icon?: React.ReactNode;
}

interface ProcessFlowProps {
  steps: Step[];
  accentColor?: string;
}

export default function ProcessFlow({ steps, accentColor = "var(--accent-primary)" }: ProcessFlowProps) {
  return (
    <div className={styles.container}>
      <div className={styles.timeline}>
        <div className={styles.line} style={{ background: `linear-gradient(to bottom, ${accentColor}, transparent)` }} />
        {steps.map((step, i) => (
          <div key={i} className={styles.step} data-animate="fade-in-left">
            <div className={styles.number} style={{ borderColor: accentColor }}>
              {step.number}
            </div>
            <div className={styles.content}>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.description}>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
