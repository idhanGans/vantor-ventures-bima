import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  label: string;
  title: string;
  description: string;
  align?: "left" | "center";
  className?: string;
  gradientTitle?: boolean;
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "left",
  className = "",
  gradientTitle = false,
}: SectionHeadingProps) {
  return (
    <div className={`${styles.container} ${styles[`align${align.charAt(0).toUpperCase() + align.slice(1)}`] } ${className}`}>
      <span className={styles.label} data-animate="fade-up">{label}</span>
      <h2
        className={`${styles.title} ${gradientTitle ? styles.gradientTitle : ""}`}
        data-animate="text-reveal"
      >
        {title}
      </h2>
      <p className={styles.description} data-animate="fade-up">
        {description}
      </p>
    </div>
  );
}
