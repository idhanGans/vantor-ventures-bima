import Link from "next/link";
import styles from "./CaseStudyCard.module.css";

interface Metric {
  label: string;
  value: string;
}

interface CaseStudyCardProps {
  title: string;
  client: string;
  image: string;
  metrics: Metric[];
  slug: string;
  category: string;
}

export default function CaseStudyCard({ title, client, image, metrics, slug, category }: CaseStudyCardProps) {
  return (
    <Link href={`/case-studies/${slug}`} className={styles.card}>
      <div className={styles.imageContainer}>
        <div className={styles.categoryBadge}>{category}</div>
        <img src={image} alt={title} className={styles.image} />
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <span className={styles.client}>{client}</span>
        <div className={styles.metrics}>
          {metrics.map((m, i) => (
            <span key={i} className={styles.metric}>{m.value} {m.label}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
