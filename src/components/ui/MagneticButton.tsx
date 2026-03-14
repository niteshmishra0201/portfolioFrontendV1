"use client";

import { ReactNode, ElementType, ComponentPropsWithoutRef, forwardRef, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/utils/cn";

type BaseProps = {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "ghost";
};

type ButtonAsButton = BaseProps &
  ComponentPropsWithoutRef<"button"> & {
    as?: "button";
  };

type ButtonAsAnchor = BaseProps &
  ComponentPropsWithoutRef<"a"> & {
    as: "a";
  };

type MagneticButtonProps = ButtonAsButton | ButtonAsAnchor;

export const MagneticButton = forwardRef<HTMLElement, MagneticButtonProps>(function MagneticButton(
  { children, className, variant = "primary", as = "button", ...rest },
  ref
) {
  const innerRef = useRef<HTMLElement | null>(null);
  const mergedRef = (node: HTMLElement | null) => {
    innerRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      // eslint-disable-next-line no-param-reassign
      ref.current = node;
    }
  };

  const handlePointerMove: React.PointerEventHandler<HTMLElement> = (event) => {
    const node = innerRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const relativeX = event.clientX - (rect.left + rect.width / 2);
    const relativeY = event.clientY - (rect.top + rect.height / 2);

    gsap.to(node, {
      x: relativeX * 0.25,
      y: relativeY * 0.25,
      duration: 0.4,
      ease: "expo.out"
    });
  };

  const handlePointerLeave: React.PointerEventHandler<HTMLElement> = () => {
    const node = innerRef.current;
    if (!node) return;
    gsap.to(node, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "expo.out"
    });
  };

  const Comp = as as ElementType;

  return (
    <Comp
      ref={mergedRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
        "data-[cursor=magnetic]:cursor-none",
        variant === "primary" &&
          "bg-gradient-to-r from-accent-purple to-accent-cyan text-slate-950 shadow-neon-purple hover:from-accent-purple hover:to-accent-amber",
        variant === "ghost" &&
          "border border-slate-700/70 bg-slate-900/60 text-slate-100 hover:border-accent-cyan/70 hover:text-accent-cyan",
        "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-accent-cyan/0 before:blur-xl before:transition-opacity before:duration-300 hover:before:bg-accent-cyan/35 hover:before:opacity-60",
        className
      )}
      {...rest}
    >
      {children}
    </Comp>
  );
});

