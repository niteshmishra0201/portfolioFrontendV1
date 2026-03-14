"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { ReactNode, useCallback } from "react";
import { cn } from "@/utils/cn";

type ProjectCardProps = {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  onViewCaseStudy: () => void;
  onOpenGithub?: () => void;
  onOpenLive?: () => void;
};

export const ProjectCard = ({
  title,
  subtitle,
  description,
  tech,
  onViewCaseStudy,
  onOpenGithub,
  onOpenLive
}: ProjectCardProps) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-40, 40], [8, -8]);
  const rotateY = useTransform(x, [-40, 40], [-8, 8]);

  const handlePointerMove: React.PointerEventHandler<HTMLDivElement> = useCallback(
    (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const offsetX = event.clientX - (rect.left + rect.width / 2);
      const offsetY = event.clientY - (rect.top + rect.height / 2);
      x.set(offsetX / 4);
      y.set(offsetY / 4);
    },
    [x, y]
  );

  const handlePointerLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.article
      style={{ x, y, rotateX, rotateY }}
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/80",
        "shadow-[0_0_40px_rgba(15,23,42,0.95)] backdrop-blur-xl"
      )}
    >
      <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 sm:h-44">
        <div className="relative flex h-full items-center justify-between px-5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-slate-300">
              {subtitle}
            </p>
            <h3 className="mt-2 text-sm font-semibold text-slate-50 sm:text-base">{title}</h3>
          </div>
          <span className="rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-[10px] text-slate-300">
            Case Study
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <p className="text-[11px] leading-relaxed text-slate-400">{description}</p>

        <div className="flex flex-wrap gap-2">
          {tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-1 text-[10px] text-slate-200 shadow-[0_0_15px_rgba(148,163,184,0.25)]"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2 text-[11px]">
          <button
            type="button"
            data-cursor="magnetic"
            onClick={onViewCaseStudy}
            className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan px-3 py-1.5 font-medium text-slate-950 shadow-neon-purple transition hover:from-accent-purple hover:to-accent-amber"
          >
            <span>View Case Study</span>
          </button>

          <div className="ml-auto flex gap-2">
            <button
              type="button"
              data-cursor="magnetic"
              onClick={onOpenGithub}
              className="rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-[10px] text-slate-200 transition hover:border-accent-cyan/70 hover:text-accent-cyan"
            >
              GitHub
            </button>
            <button
              type="button"
              data-cursor="magnetic"
              onClick={onOpenLive}
              className="rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-[10px] text-slate-200 transition hover:border-accent-amber/70 hover:text-accent-amber"
            >
              Live Demo
            </button>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/15 via-transparent to-accent-cyan/20" />
        </div>
      </div>
    </motion.article>
  );
};

