"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import TextReveal from "@/components/ui/TextReveal";
import GlowCard from "@/components/ui/GlowCard";
import styles from "./PositioningSection.module.css";

export default function PositioningSection() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        <div className={styles.left}>
          <SectionHeading
            label="WHO WE ARE"
            title="Strategic by Scale, Precise by Nature"
            description="We are a full-spectrum media buying powerhouse, blending massive scale with surgical precision to dominate the most competitive entertainment verticals on the planet."
          />
          <div style={{ marginTop: "var(--space-md)" }}>
             <TextReveal tag="p" className="text-body" style={{ color: "var(--text-secondary)" }}>
               From high-impact audio streaming to the precision of iGaming acquisition, our ecosystem is built for one thing: performance.
             </TextReveal>
          </div>
        </div>

        <div className={styles.right}>
          <GlowCard className="max-w-md">
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "1.5rem" }}>📊</span>
                <div>
                  <strong style={{ display: "block", color: "var(--text-primary)" }}>Data-Driven</strong>
                  <span style={{ fontSize: "var(--text-body-sm)", color: "var(--text-secondary)" }}>Real-time optimization at scale</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "1.5rem" }}>🎯</span>
                <div>
                  <strong style={{ display: "block", color: "var(--text-primary)" }}>Full-Funnel</strong>
                  <span style={{ fontSize: "var(--text-body-sm)", color: "var(--text-secondary)" }}>Acquisition to retention mastery</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "1.5rem" }}>🌐</span>
                <div>
                  <strong style={{ display: "block", color: "var(--text-primary)" }}>Multi-Vertical</strong>
                  <span style={{ fontSize: "var(--text-body-sm)", color: "var(--text-secondary)" }}>Diversified reach across markets</span>
                </div>
              </div>
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
}
