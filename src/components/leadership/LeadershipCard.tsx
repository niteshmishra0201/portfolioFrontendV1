"use client";

import { motion } from "framer-motion";

type LeadershipCardProps = {
  role: string;
  organization: string;
  description: string;
  responsibilities: string[];
};

export const LeadershipCard = ({
  role,
  organization,
  description,
  responsibilities
}: LeadershipCardProps) => {
  return (
    <motion.article
      className="glass-panel flex h-full flex-col border-slate-800/80 bg-slate-950/80 p-4 text-[11px] text-slate-300 shadow-[0_0_32px_rgba(15,23,42,1)]"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -4, scale: 1.02 }}
    >
      <header className="mb-2">
        <p className="text-[11px] font-semibold text-slate-50">{role}</p>
        <p className="text-[10px] text-accent-cyan">{organization}</p>
      </header>
      <p className="text-[10px] text-slate-400">{description}</p>
      <div className="mt-2">
        <p className="mb-1 text-[10px] font-semibold text-slate-200">Key responsibilities</p>
        <ul className="space-y-0.5 text-[10px] text-slate-300">
          {responsibilities.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
};

