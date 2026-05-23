"use client";

import Button from "@/components/ui/Button";
import TextReveal from "@/components/ui/TextReveal";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.bgLayer}>
        <div className={`${styles.floodlight} ${styles.lightCyan}`} />
        <div className={`${styles.floodlight} ${styles.lightGold}`} />
        <div className={`${styles.bgLayer} ${styles.noise}`} />
      </div>

      <div className={styles.content}>
        <span className={styles.label} data-animate="fade-up">PREMIUM MEDIA BUYING ECOSYSTEM</span>
        <TextReveal tag="h1" className={styles.headline}>
          Where Performance Meets Spectacle
        </TextReveal>
        <p className={styles.subtext} data-animate="fade-up">
          Delivering immersive media buying solutions across Audio, eCommerce, Mobile Apps, and Casino verticals
        </p>
        <Button variant="primary" size="lg">
          Explore Our Ecosystem
        </Button>
      </div>

      <div className={styles.scrollIndicator}>
        <div className={styles.chevron} />
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
