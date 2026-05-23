"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import StatCard from "@/components/ui/StatCard";
import styles from "./StatsSection.module.css";

const STATS = [
  { value: "250M", label: "Monthly Impressions", suffix: "+" },
  { value: "12K", label: "Campaigns Delivered", suffix: "+" },
  { value: "98", label: "Client Retention Rate", suffix: "%" },
  { value: "45", label: "Markets Reached", suffix: "+" },
  { value: "3.2", label: "Average ROAS", suffix: "x" },
  { value: "180M", label: "Media Spend Managed", suffix: "$" },
];

export default function StatsSection({ metrics = [] }: { metrics?: any[] }) {
  const data = metrics.length > 0 ? metrics : STATS;
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeading
          label="BY THE NUMBERS"
          title="Unmatched Scale, Proven Results"
          description="Our infrastructure is built to handle massive volume without sacrificing the precision of a boutique agency."
          align="center"
        />
        <div className={styles.statsGrid}>
          {data.map((stat, index) => (
            <StatCard
              key={index}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
