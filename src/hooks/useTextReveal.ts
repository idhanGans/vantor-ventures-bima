"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRESETS } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

export function useTextReveal(ref: React.RefObject<HTMLElement>, options: any = {}) {
  useGSAP(() => {
    if (!ref.current) return;

    const element = ref.current;
    const text = element.innerText;
    const words = text.split(" ");

    element.innerHTML = words
      .map(word => `<span class="word" style="display:inline-block; opacity:0; transform:translateY(20px); margin-right:0.25em">${word}</span>`)
      .join("");

    const spans = element.querySelectorAll(".word");

    gsap.to(spans, {
      ...PRESETS.TEXT_REVEAL,
      ...options,
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  }, { scope: ref });
}
