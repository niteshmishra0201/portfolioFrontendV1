"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId: number;

    const render = () => {
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      ringX += dx * 0.15;
      ringY += dy * 0.15;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      ring.style.transform = `translate3d(${ringX - ring.offsetWidth / 2}px, ${
        ringY - ring.offsetHeight / 2
      }px, 0)`;

      rafId = requestAnimationFrame(render);
    };

    const handleMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    };

    const handleEnter = () => {
      gsap.to([dot, ring], {
        opacity: 1,
        duration: 0.2,
        ease: "power3.out"
      });
    };

    const handleLeave = () => {
      gsap.to([dot, ring], {
        opacity: 0,
        duration: 0.25,
        ease: "power3.out"
      });
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerenter", handleEnter);
    window.addEventListener("pointerleave", handleLeave);
    rafId = requestAnimationFrame(render);

    const interactiveNodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-cursor='magnetic']")
    );

    interactiveNodes.forEach((node) => {
      node.addEventListener("pointerenter", () => {
        gsap.to(ring, {
          scale: 1.6,
          borderColor: "rgba(34, 211, 238, 0.9)",
          duration: 0.3,
          ease: "power3.out",
          boxShadow:
            "0 0 40px rgba(124, 58, 237, 0.6), 0 0 80px rgba(34, 211, 238, 0.7), 0 0 100px rgba(245, 158, 11, 0.5)"
        });
        gsap.to(dot, {
          scale: 0.6,
          duration: 0.3,
          ease: "power3.out"
        });
      });
      node.addEventListener("pointerleave", () => {
        gsap.to(ring, {
          scale: 1,
          borderColor: "rgba(148, 163, 184, 0.6)",
          duration: 0.3,
          ease: "power3.out",
          boxShadow:
            "0 0 40px rgba(124, 58, 237, 0.4), 0 0 60px rgba(34, 211, 238, 0.4)"
        });
        gsap.to(dot, {
          scale: 1,
          duration: 0.3,
          ease: "power3.out"
        });
      });
    });

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerenter", handleEnter);
      window.removeEventListener("pointerleave", handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
};

