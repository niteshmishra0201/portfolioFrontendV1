import gsap from "gsap";

export const createBasicReveal = (targets: gsap.TweenTarget, delay = 0) =>
  gsap.fromTo(
    targets,
    { autoAlpha: 0, y: 24 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      delay
    }
  );

