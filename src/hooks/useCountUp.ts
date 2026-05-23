"use client";

import { useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CountUpOptions {
  duration?: number;
  suffix?: string;
  decimals?: number;
  separator?: string;
}

export function useCountUp(
  ref: React.RefObject<HTMLElement>,
  endValue: number,
  options: CountUpOptions = {},
) {
  const { duration = 2, suffix = "", decimals = 0 } = options;
  const [displayValue, setDisplayValue] = useState("0");
  const [isAnimating, setIsAnimating] = useState(false);

  useGSAP(
    () => {
      if (!ref.current) return;

      const element = ref.current;
      const obj = { value: 0 };

      gsap.to(obj, {
        value: endValue,
        duration,
        ease: "power3.out",
        onStart: () => setIsAnimating(true),
        onUpdate: () => {
          const formatted = obj.value.toLocaleString(undefined, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          });
          setDisplayValue(`${formatted}${suffix}`);
        },
        onComplete: () => setIsAnimating(false),
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: ref },
  );

  return { displayValue, isAnimating };
}
