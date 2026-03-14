"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

type StatsCounterProps = {
  label: string;
  value: number;
  suffix?: string;
};

export const StatsCounter = ({ label, value, suffix }: StatsCounterProps) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const duration = 1.2;
    const start = performance.now();
    let frame: number;

    const loop = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      setDisplayValue(Math.round(value * progress));
      if (progress < 1) {
        frame = requestAnimationFrame(loop);
      }
    };

    frame = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="glass-panel flex flex-1 flex-col items-start justify-between border-slate-800/80 bg-slate-950/80 px-4 py-3 text-[11px] text-slate-300 shadow-[0_0_26px_rgba(15,23,42,1)]"
    >
      <div className="text-xs font-semibold text-slate-100">{label}</div>
      <div className="mt-1 text-lg font-semibold tracking-tight text-slate-50">
        {displayValue}
        {suffix}
      </div>
    </motion.div>
  );
};

