"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./PageTransition.module.css";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isExiting, setIsExiting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    setIsExiting(true);

    const timer = setTimeout(() => {
      setIsExiting(false);
      setIsLoading(false);
    }, 400);

    return () => {
      clearTimeout(timer);
    };
  }, [pathname]);

  return (
    <>
      <div className={`${styles.loadingBar} ${isLoading ? styles.loadingBarActive : ""}`} />
      <div className={`${styles.container} ${isExiting ? styles.exit : ""}`}>
        {children}
      </div>
    </>
  );
}
