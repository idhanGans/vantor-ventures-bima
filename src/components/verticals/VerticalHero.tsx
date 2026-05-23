"use client";

import Button from "@/components/ui/Button";
import TextReveal from "@/components/ui/TextReveal";
import styles from "./VerticalHero.module.css";

interface VerticalHeroProps {
  label: string;
  headline: string;
  description: string;
  accentColor: string;
  backgroundEffect: React.ReactNode;
  ctaText?: string;
  ctaHref?: string;
}

export default function VerticalHero({
  label,
  headline,
  description,
  accentColor,
  backgroundEffect,
  ctaText = "Get Started",
  ctaHref = "/contact",
}: VerticalHeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <span className={styles.label} style={{ color: accentColor }}>{label}</span>
        <TextReveal tag="h1" className={styles.headline}>
          {headline}
        </TextReveal>
        <p className={styles.description} data-animate="fade-up">
          {description}
        </p>
        <div style={{ marginTop: "var(--space-sm)" }}>
          <Button variant="outline" size="lg" href={ctaHref} style={{ borderColor: accentColor, color: accentColor }}>
            {ctaText}
          </Button>
        </div>
      </div>
      <div className={styles.visual}>
        {backgroundEffect}
      </div>
    </section>
  );
}
