import styles from "./MetricRow.module.css";

interface Metric {
  label: string;
  value: string;
  maxValue?: number;
  suffix?: string;
}

interface MetricRowProps {
  metrics: Metric[];
}

export default function MetricRow({ metrics }: MetricRowProps) {
  return (
    <div className={styles.container}>
      {metrics.map((metric, index) => (
        <div key={index} className={styles.row} data-animate="fade-up">
          <span className={styles.label}>{metric.label}</span>
          <div className={styles.track}>
            <div
              className={styles.fill}
              style={{
                width: `${Math.min(
                  (Math.abs(Number.parseFloat(metric.value)) /
                    (metric.maxValue ?? 100)) *
                    100,
                  100,
                )}%`,
              }}
            />
          </div>
          <span className={styles.value}>
            {metric.value}
            {metric.suffix ?? ""}
          </span>
        </div>
      ))}
    </div>
  );
}
