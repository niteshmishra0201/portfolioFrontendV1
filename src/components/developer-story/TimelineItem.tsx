"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/utils/cn";

type TimelineItemProps = {
  year: string;
  title: string;
  description: string;
  isLast?: boolean;
};

export const timelineItemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

export const TimelineItem = ({ year, title, description, isLast }: TimelineItemProps) => {
  return (
    <motion.li
      variants={timelineItemVariants}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="relative pl-8"
    >
      <div className="absolute left-0 top-0 flex h-full flex-col items-center">
        <span className="relative flex h-3 w-3 items-center justify-center">
          <span className="absolute h-3 w-3 rounded-full bg-accent-purple/30 blur-[2px]" />
          <span className="relative h-2 w-2 rounded-full bg-accent-cyan shadow-neon-cyan" />
        </span>
        {!isLast && (
          <span className="mt-1 h-full w-px bg-gradient-to-b from-accent-purple/60 via-slate-700/70 to-slate-800/0" />
        )}
      </div>

      <div
        className={cn(
          "glass-panel border border-slate-800/80 bg-slate-950/70 px-4 py-3.5",
          "shadow-[0_0_20px_rgba(15,23,42,0.9)]"
        )}
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">{year}</p>
        <h3 className="mt-1 text-xs font-semibold text-slate-100">{title}</h3>
        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">{description}</p>
      </div>
    </motion.li>
  );
};

