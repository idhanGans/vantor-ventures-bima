import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const GSAP_DEFAULTS = {
  ease: "power3.out",
  duration: 1,
  stagger: 0.1,
  scrollTrigger: {
    start: "top 85%",
    end: "bottom 20%",
    toggleActions: "play none none none",
  },
};

export const PRESETS = {
  FADE_UP: {
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: "power3.out",
  },
  FADE_DOWN: {
    opacity: 0,
    y: -40,
    duration: 0.8,
    ease: "power3.out",
  },
  FADE_LEFT: {
    opacity: 0,
    x: -60,
    duration: 0.8,
    ease: "power3.out",
  },
  FADE_RIGHT: {
    opacity: 0,
    x: 60,
    duration: 0.8,
    ease: "power3.out",
  },
  SCALE_IN: {
    opacity: 0,
    scale: 0.9,
    duration: 0.8,
    ease: "power3.out",
  },
  TEXT_REVEAL: {
    opacity: 0,
    y: 20,
    duration: 0.5,
    stagger: 0.03,
    ease: "power2.out",
  },
  PARALLAX_SLOW: {
    yPercent: -10,
    ease: "none",
  },
  PARALLAX_MEDIUM: {
    yPercent: -20,
    ease: "none",
  },
  PARALLAX_FAST: {
    yPercent: -30,
    ease: "none",
  },
} as const;

export function createScrollTimeline(
  trigger: gsap.DOMTarget,
  options: Record<string, unknown> = {},
) {
  return gsap.timeline({
    scrollTrigger: {
      ...GSAP_DEFAULTS.scrollTrigger,
      trigger,
      ...options,
    },
  });
}

export function createCountUpAnimation(
  element: HTMLElement,
  endValue: number,
  duration = 2,
  suffix = "",
) {
  const startValue = 0;
  const obj = { value: startValue };

  return gsap.to(obj, {
    value: endValue,
    duration,
    ease: "power3.out",
    onUpdate: () => {
      element.innerText = `${Math.ceil(obj.value)}${suffix}`;
    },
    scrollTrigger: {
      trigger: element,
      start: "top 85%",
      once: true,
    },
  });
}

export function createTextReveal(
  element: HTMLElement,
  options: Record<string, unknown> = {},
) {
  const words = element.innerText.split(" ");
  element.innerHTML = words
    .map(
      (word) =>
        `<span class="word" style="display:inline-block; opacity:0; transform:translateY(20px); margin-right:0.25em">${word}</span>`,
    )
    .join("");

  const spans = element.querySelectorAll(".word");

  return gsap.to(spans, {
    ...PRESETS.TEXT_REVEAL,
    ...options,
    scrollTrigger: {
      trigger: element,
      start: "top 85%",
      toggleActions: "play none none none",
    },
  });
}

export function createParallax(element: HTMLElement, speed = 0.2) {
  return gsap.to(element, {
    yPercent: -20 * speed,
    ease: "none",
    scrollTrigger: {
      trigger: element,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });
}

export function createStaggeredEntrance(
  elements: HTMLElement[],
  fromVars: Record<string, unknown> = PRESETS.FADE_UP,
  stagger = 0.1,
) {
  return gsap.from(elements, {
    ...fromVars,
    stagger,
    scrollTrigger: {
      trigger: elements[0],
      start: "top 85%",
      toggleActions: "play none none none",
    },
  });
}
