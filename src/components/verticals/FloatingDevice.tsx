"use client";

import { useRef } from "react";
import { useParallax } from "@/hooks/useParallax";
import styles from "./FloatingDevice.module.css";

export default function FloatingDevice() {
  const deviceRef = useRef<HTMLDivElement>(null);
  useParallax(deviceRef, 0.1);

  return (
    <div className={styles.deviceContainer}>
      <div ref={deviceRef} className={styles.phoneFrame}>
        <div className={styles.notch} />
        <div className={styles.screen}>
          <div className={styles.screenContent}>
            <div className={styles.appBar} />
            <div className={styles.appCard} />
            <div className={styles.appCard} />
            <div className={styles.appCard} />
            <div className={styles.appCard} />
          </div>
        </div>
      </div>
    </div>
  );
}
