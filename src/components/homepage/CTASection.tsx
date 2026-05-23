"use client";

import Button from "@/components/ui/Button";
import TextReveal from "@/components/ui/TextReveal";
import styles from "./CTASection.module.css";

export default function CTASection() {
  return (
    <section className={styles.section}>
      <div className={styles.spotlight} />
      <div className={styles.content}>
        <TextReveal tag="h1" className={styles.headline}>
          Ready to Fill the Stadium?
        </TextReveal>
        <p className={styles.subtext} data-animate="fade-up">
          Let's build your next high-performance campaign together.
        </p>
        <div className={styles.btns}>
          <Button variant="primary" size="lg" href="/contact">
            Start a Project
          </Button>
          <Button variant="outline" size="lg" href="/about">
            View Our Work
          </Button>
        </div>
      </div>
    </section>
  );
}
