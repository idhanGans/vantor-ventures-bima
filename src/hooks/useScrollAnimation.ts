"use client";

import type { RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GSAP_DEFAULTS } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimation(
  ref: RefObject<HTMLElement | null>,
  animationVars: Record<string, unknown>,
  scrollTriggerOptions: Record<string, unknown> = {},
) {
  useGSAP(
    () => {
      if (!ref.current) return;

      gsap.from(ref.current, {
        ...animationVars,
        scrollTrigger: {
          ...GSAP_DEFAULTS.scrollTrigger,
          trigger: ref.current,
          ...scrollTriggerOptions,
        },
      });
    },
    { scope: ref },
  );
}
