"use client";

import { useEffect, useRef } from "react";
import { createParallax } from "@/animations/parallax";

export const useParallax = () => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const tween = createParallax(ref.current, { y: 60 });
    return () => {
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, []);

  return ref;
};

