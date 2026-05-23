"use client";

import { useRef, useEffect } from "react";
import styles from "./GlowCard.module.css";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  style?: React.CSSProperties;
}

type GlowCardStyle = React.CSSProperties & {
  ["--glow-color"]?: string;
};

export default function GlowCard({
  children,
  className = "",
  glowColor = "var(--accent-glow)",
  style,
}: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mouse-x", `${x}%`);
      card.style.setProperty("--mouse-y", `${y}%`);
    };

    card.addEventListener("mousemove", handleMouseMove);
    return () => card.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={cardRef}
      className={`${styles.glowCard} ${className}`}
      style={{ ...(style ?? {}), ["--glow-color"]: glowColor } as GlowCardStyle}
    >
      <div className={styles.glow} />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
