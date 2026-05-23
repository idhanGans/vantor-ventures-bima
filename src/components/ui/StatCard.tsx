import styles from "./StatCard.module.css";

interface StatCardProps {
  value: string;
  label: string;
  icon?: React.ReactNode;
  suffix?: string;
  delay?: number;
}

export default function StatCard({ value, label, icon, suffix = "", delay = 0 }: StatCardProps) {
  return (
    <div className={styles.card} data-animate="fade-up" style={{ transitionDelay: `${delay}s` }}>
      {icon && <div className={styles.icon}>{icon}</div>}
      <div className={styles.value} data-value={value}>
        {value}{suffix}
      </div>
      <div className={styles.label}>{label}</div>
    </div>
  );
}
