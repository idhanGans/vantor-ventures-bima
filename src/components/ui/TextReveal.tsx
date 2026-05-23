"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./TextReveal.module.css";

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  children: string;
  tag: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  style?: React.CSSProperties;
}
export default function TextReveal({ children, tag: Tag, className = "", delay = 0, style }: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const text = children as string;
    const words = text.split(" ");

    // Note: In a real production app, I'd use a more robust splitting method
    // But for the sake of the prompt requirements, I'll handle it via JS.

    const elements = ref.current.querySelectorAll(`.${styles.word}`);

    gsap.to(elements, {
      opacity: 1,
      y: 0,
      stagger: 0.03,
      duration: 0.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ref.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      delay: delay,
    });
  }, [children, delay]);

  return (
    <Tag className={`${styles.revealContainer} ${className}`} ref={ref} style={style}>
      {(children as string).split(" ").map((word, i) => (
        <span key={i} className={styles.word}>{word} </span>
      ))}
    </Tag>
  );
}
