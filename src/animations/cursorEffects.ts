"use client";

import gsap from "gsap";

export const attachCursorHoverEffect = (targets: string, ringEl: HTMLElement, dotEl: HTMLElement) => {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>(targets));

  nodes.forEach((node) => {
    node.addEventListener("pointerenter", () => {
      gsap.to(ringEl, {
        scale: 1.6,
        duration: 0.25,
        ease: "power3.out"
      });
      gsap.to(dotEl, {
        scale: 0.6,
        duration: 0.25,
        ease: "power3.out"
      });
    });

    node.addEventListener("pointerleave", () => {
      gsap.to(ringEl, {
        scale: 1,
        duration: 0.25,
        ease: "power3.out"
      });
      gsap.to(dotEl, {
        scale: 1,
        duration: 0.25,
        ease: "power3.out"
      });
    });
  });
};

