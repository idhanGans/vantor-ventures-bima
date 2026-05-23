"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./FloatingCTA.module.css";

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isDismissed) return null;

  return (
    <div className={`${styles.cta} ${!isVisible ? styles.ctaHidden : ""}`}>
      <div className={styles.close} onClick={() => setIsDismissed(true)}>✕</div>
      <span style={{ color: "var(--text-primary)", fontSize: "var(--text-body-sm)" }}>Ready to start?</span>
      <Link href="/contact" className={styles.button}>
        Book a Call →
      </Link>
    </div>
  );
}
