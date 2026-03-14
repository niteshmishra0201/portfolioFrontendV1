"use client";

import { motion } from "framer-motion";
import { ArchitectureDiagram, ArchitectureLayer } from "./ArchitectureDiagram";

type ArchitectureCardProps = {
  title: string;
  description: string;
  layers: ArchitectureLayer[];
  features: string[];
  tech: string[];
};

export const ArchitectureCard = ({
  title,
  description,
  layers,
  features,
  tech
}: ArchitectureCardProps) => {
  return (
    <motion.article
      className="glass-panel flex h-full flex-col border-slate-800/80 bg-slate-950/80 p-4 text-[11px] text-slate-300 shadow-[0_0_40px_rgba(15,23,42,1)]"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      whileHover={{ y: -4, scale: 1.01 }}
    >
      <header className="mb-3">
        <h3 className="text-xs font-semibold text-slate-50">{title}</h3>
        <p className="mt-1 text-[10px] text-slate-400">{description}</p>
      </header>

      <div className="mb-3">
        <ArchitectureDiagram layers={layers} />
      </div>

      <div className="mb-3">
        <p className="mb-1 text-[10px] font-semibold text-slate-200">Key Features</p>
        <ul className="space-y-0.5 text-[10px] text-slate-400">
          {features.map((feature) => (
            <li key={feature} className="leading-snug">
              • {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-1">
        <p className="mb-1 text-[10px] font-semibold text-slate-200">Tech Stack</p>
        <div className="flex flex-wrap gap-1.5">
          {tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-[10px] text-slate-200 shadow-[0_0_18px_rgba(148,163,184,0.35)]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
};

