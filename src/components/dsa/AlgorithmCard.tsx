"use client";

import { motion } from "framer-motion";

type AlgorithmCardProps = {
  title: string;
  description: string;
  problems: string[];
};

export const AlgorithmCard = ({ title, description, problems }: AlgorithmCardProps) => {
  return (
    <motion.article
      className="glass-panel flex h-full flex-col border-slate-800/80 bg-slate-950/80 p-4 text-[11px] text-slate-300 shadow-[0_0_32px_rgba(15,23,42,1)]"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -4, scale: 1.02 }}
    >
      <h3 className="text-xs font-semibold text-slate-50">{title}</h3>
      <p className="mt-1 text-[10px] text-slate-400">{description}</p>
      <ul className="mt-2 space-y-0.5 text-[10px] text-slate-300">
        {problems.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </motion.article>
  );
};

