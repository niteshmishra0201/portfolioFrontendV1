"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type BlogCardProps = {
  title: string;
  description: string;
  topics: string[];
};

export const BlogCard = ({ title, description, topics }: BlogCardProps) => {
  return (
    <motion.article
      className="group glass-panel flex h-full flex-col overflow-hidden border-slate-800/80 bg-slate-950/80 text-[11px] text-slate-300 shadow-[0_0_32px_rgba(15,23,42,1)]"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -4, scale: 1.02 }}
    >
      <div className="relative h-28 w-full overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 sm:h-32">
        <motion.div
          initial={{ scale: 1.1, opacity: 0.4 }}
          whileHover={{ scale: 1.15, opacity: 0.7 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-accent-purple/40 via-transparent to-accent-cyan/50" />
        </motion.div>
        <div className="relative flex h-full items-end px-4 pb-3">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-slate-200">
            Article
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <header>
          <h3 className="text-xs font-semibold text-slate-50">{title}</h3>
          <p className="mt-1 text-[10px] text-slate-400">{description}</p>
        </header>

        <div className="flex flex-wrap gap-1.5">
          {topics.map((topic) => (
            <span
              key={topic}
              className="rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-[10px] text-slate-200 shadow-[0_0_18px_rgba(148,163,184,0.3)]"
            >
              {topic}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-1">
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan px-3 py-1.5 text-[10px] font-medium text-slate-950 shadow-neon-purple transition group-hover:from-accent-purple group-hover:to-accent-amber"
          >
            Read More
          </button>
        </div>
      </div>
    </motion.article>
  );
};

