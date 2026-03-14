"use client";

import { useEffect, useRef } from "react";
import { useAnimation, type AnimationControls } from "framer-motion";

type UseScrollRevealResult = {
  ref: (node: HTMLElement | null) => void;
  controls: AnimationControls;
};

export const useScrollReveal = (): UseScrollRevealResult => {
  const controls = useAnimation();
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            controls.start("visible").catch(() => null);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [controls]);

  const ref = (node: HTMLElement | null) => {
    elementRef.current = node;
  };

  return { ref, controls };
};

