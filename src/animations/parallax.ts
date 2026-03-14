import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined" && gsap.core.globals().ScrollTrigger == null) {
  gsap.registerPlugin(ScrollTrigger);
}

type ParallaxOptions = {
  y?: number;
};

export const createParallax = (target: gsap.TweenTarget, options: ParallaxOptions = {}) => {
  const { y = 80 } = options;

  return gsap.to(target, {
    y,
    ease: "none",
    scrollTrigger: {
      trigger: target,
      scrub: 1,
      start: "top bottom",
      end: "bottom top"
    }
  });
};

