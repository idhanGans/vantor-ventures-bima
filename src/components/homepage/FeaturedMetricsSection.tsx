"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import MetricRow from "@/components/ui/MetricRow";
import styles from "./FeaturedMetricsSection.module.css";

const METRICS = [
  { label: "Click-through Rate", value: "4.2%", maxValue: 10 },
  { label: "Conversion Rate", value: "12.8%", maxValue: 20 },
  { label: "Cost Per Acquisition", value: "-34%", maxValue: 50 }, // relative decrease
  { label: "Return on Ad Spend", value: "3.2x", maxValue: 5 },
];

export default function FeaturedMetricsSection({ metrics = [] }: { metrics?: any[] }) {
  const data = metrics.length > 0 ? metrics : METRICS;
  return (
    <section className={styles.section}>
      <div className={styles.gridOverlay} />
      <div className={styles.container}>
        <SectionHeading
          label="PERFORMANCE METRICS"
          title="Numbers That Define Excellence"
          description="Our performance isn't just a claim—it's a measurable reality across every campaign we launch."
          align="center"
        />
        <div style={{ width: "100%", maxWidth: "800px" }}>
          {data.map((metric, i) => (
            <MetricRow key={i} metrics={[metric]} />
          ))}
        </div>
      </div>
    </section>
  );
}
