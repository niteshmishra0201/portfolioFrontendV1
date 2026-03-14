"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/utils/cn";

type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  features: string[];
  github?: string;
  live?: string;
};

type ProjectModalProps = {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
};

export const ProjectModal = ({ project, isOpen, onClose }: ProjectModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && project ? (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 backdrop-blur-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={cn(
              "glass-panel relative max-h-[80vh] w-full max-w-2xl overflow-y-auto border-slate-800/80 bg-slate-950/90 p-6 sm:p-7"
            )}
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent-cyan">
                  Case Study
                </p>
                <h2 className="mt-1 text-base font-semibold text-slate-50 sm:text-lg">
                  {project.name}
                </h2>
                <p className="mt-1 text-[11px] text-slate-400">{project.tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-300 transition hover:border-accent-cyan/70 hover:text-accent-cyan"
              >
                Close
              </button>
            </div>

            <div className="space-y-4 text-sm text-slate-300">
              <p>{project.description}</p>

              <div className="grid gap-4 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold text-slate-200">Key Features</h3>
                  <ul className="list-disc space-y-1 pl-4 text-[11px] text-slate-400">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-semibold text-slate-200">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-[10px] text-slate-200 shadow-[0_0_18px_rgba(148,163,184,0.3)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-slate-200">Architecture</h3>
                <div className="flex h-28 items-center justify-center rounded-2xl border border-dashed border-slate-700/80 bg-slate-950/70 text-[11px] text-slate-500">
                  Architecture diagram placeholder
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-slate-200 transition hover:border-accent-cyan/70 hover:text-accent-cyan"
                  >
                    GitHub
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-slate-200 transition hover:border-accent-amber/70 hover:text-accent-amber"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

