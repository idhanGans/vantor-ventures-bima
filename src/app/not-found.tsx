import Button from "@/components/ui/Button";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.notFoundPage}>
      <h1 className={styles.code}>404</h1>
      <p className={styles.subtitle}>This page is out of play.</p>
      <Button variant="outline" size="lg" href="/">
        Return Home →
      </Button>
    </div>
  );
}
