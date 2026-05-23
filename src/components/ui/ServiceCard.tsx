import Link from "next/link";
import styles from "./ServiceCard.module.css";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  accentColor?: string;
}

type ServiceCardStyle = React.CSSProperties & {
  ["--border-glow"]?: string;
};

export default function ServiceCard({
  title,
  description,
  icon,
  href,
  accentColor = "var(--accent-primary)",
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className={styles.card}
      style={{ "--border-glow": accentColor } as ServiceCardStyle}
    >
      <div className={styles.iconWrapper}>
        <div className={styles.iconGlow} style={{ background: accentColor }} />
        <div style={{ color: accentColor, zIndex: 1 }}>{icon}</div>
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <div className={styles.indicator} style={{ color: accentColor }}>
        →
      </div>
    </Link>
  );
}
