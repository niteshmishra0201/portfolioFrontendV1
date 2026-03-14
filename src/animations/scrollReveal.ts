import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined" && gsap.core.globals().ScrollTrigger == null) {
  gsap.registerPlugin(ScrollTrigger);
}

type ScrollRevealOptions = {
  y?: number;
  opacity?: number;
  duration?: number;
  delay?: number;
};

export const createScrollReveal = (target: gsap.TweenTarget, options: ScrollRevealOptions = {}) => {
  const { y = 32, opacity = 0, duration = 0.8, delay = 0 } = options;

  return gsap.fromTo(
    target,
    { y, autoAlpha: opacity },
    {
      y: 0,
      autoAlpha: 1,
      duration,
      delay,
      ease: "power3.out",
      scrollTrigger: {
        trigger: target,
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    }
  );
};

