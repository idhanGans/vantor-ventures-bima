import styles from "./loading.module.css";

export default function Loading() {
  return (
    <div className={styles.loadingPage}>
      <div className={styles.logoV}>V</div>
      <div className={styles.bar}>
        <div className={styles.shimmer} />
      </div>
    </div>
  );
}
