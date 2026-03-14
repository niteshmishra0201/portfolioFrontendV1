"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/utils/cn";

export type ArchitectureLayer = {
  name: string;
  description: string;
};

type ArchitectureDiagramProps = {
  layers: ArchitectureLayer[];
};

const layerVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 }
};

export const ArchitectureDiagram = ({ layers }: ArchitectureDiagramProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <motion.ol
      className="relative flex flex-col items-stretch gap-2 text-[11px]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.08 }}
    >
      {layers.map((layer, index) => {
        const isLast = index === layers.length - 1;
        const isHovered = hoveredIndex === index;
        return (
          <motion.li
            key={layer.name}
            variants={layerVariants}
            className="relative flex flex-col items-center"
          >
            <button
              type="button"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex((prev) => (prev === index ? null : prev))}
              className={cn(
                "glass-panel relative w-full border border-slate-800/80 bg-slate-950/80 px-3 py-2.5 text-left",
                "transition-transform duration-200",
                isHovered && "shadow-neon-purple scale-[1.02] border-accent-cyan/70"
              )}
            >
              <p className="text-[11px] font-semibold text-slate-100">{layer.name}</p>
              <p className="mt-0.5 text-[10px] text-slate-400 line-clamp-2">{layer.description}</p>
            </button>

            {!isLast && (
              <motion.div
                className="my-1 flex h-4 items-center justify-center"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05, duration: 0.3 }}
              >
                <div className="h-full w-px bg-gradient-to-b from-accent-purple via-accent-cyan to-accent-amber" />
              </motion.div>
            )}
          </motion.li>
        );
      })}
    </motion.ol>
  );
};

