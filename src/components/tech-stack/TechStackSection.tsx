"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const TechGalaxyScene = dynamic(
  () => import("@/three/tech-galaxy/TechGalaxyScene").then((m) => m.TechGalaxyScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-80 w-full items-center justify-center rounded-3xl border border-slate-800/80 bg-slate-950/80 md:h-96">
        <p className="text-[11px] text-slate-500">Initializing tech galaxy…</p>
      </div>
    )
  }
);

const FRONTEND = ["React", "Next.js", "Tailwind CSS"];
const BACKEND = ["Node.js", "Express.js"];
const DB = ["MongoDB", "PostgreSQL"];
const AI = ["LLM APIs", "AI Chat Integration"];
const DEVOPS = ["AWS", "Docker"];

export const TechStackSection = () => {
  return (
    <section
      id="stack"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8"
      aria-labelledby="tech-stack-title"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="space-y-6"
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent-cyan">
              Tech Stack Ecosystem
            </p>
            <h2
              id="tech-stack-title"
              className="mt-2 text-lg font-semibold tracking-tight text-slate-50 sm:text-xl"
            >
              Technologies I use to build scalable AI-powered platforms.
            </h2>
            <p className="mt-3 max-w-md text-[11px] text-slate-400">
              A system-first view of the tools behind my work—from frontend experiences to AI
              orchestration, data, and cloud infrastructure.
            </p>
          </div>

          <div className="space-y-4 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 shadow-[0_0_40px_rgba(15,23,42,1)]">
            <div className="grid gap-4 text-[11px] text-slate-300 sm:grid-cols-2">
              <div>
                <p className="font-semibold text-slate-100">Frontend</p>
                <p className="mt-1 text-slate-400">
                  React, Next.js, and Tailwind power high-performance, animation-rich interfaces.
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-100">Backend &amp; Infra</p>
                <p className="mt-1 text-slate-400">
                  Node.js, Express, and cloud primitives for resilient APIs and data flows.
                </p>
              </div>
            </div>

            <div className="grid gap-3 text-[11px] text-slate-300 sm:grid-cols-3">
              <div>
                <p className="font-semibold text-slate-100">Data</p>
                <p className="mt-1 text-slate-400">MongoDB and PostgreSQL for transactional and analytical workloads.</p>
              </div>
              <div>
                <p className="font-semibold text-slate-100">AI</p>
                <p className="mt-1 text-slate-400">
                  LLM APIs and chat integrations to add intelligence and automation.
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-100">DevOps</p>
                <p className="mt-1 text-slate-400">
                  AWS and Docker for deployment, scaling, and observability foundations.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 text-[10px] text-slate-300 md:hidden">
            <div>
              <p className="mb-1 text-[11px] font-semibold text-slate-100">Frontend</p>
              <div className="flex flex-wrap gap-2">
                {FRONTEND.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-1 shadow-[0_0_18px_rgba(148,163,184,0.3)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-1 text-[11px] font-semibold text-slate-100">Backend</p>
              <div className="flex flex-wrap gap-2">
                {BACKEND.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-1 shadow-[0_0_18px_rgba(148,163,184,0.3)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-1 text-[11px] font-semibold text-slate-100">Database</p>
              <div className="flex flex-wrap gap-2">
                {DB.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-1 shadow-[0_0_18px_rgba(148,163,184,0.3)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-1 text-[11px] font-semibold text-slate-100">AI</p>
              <div className="flex flex-wrap gap-2">
                {AI.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-1 shadow-[0_0_18px_rgba(148,163,184,0.3)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-1 text-[11px] font-semibold text-slate-100">DevOps</p>
              <div className="flex flex-wrap gap-2">
                {DEVOPS.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-700/70 bg-slate-900/80 px-3 py-1 shadow-[0_0_18px_rgba(148,163,184,0.3)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="hidden md:block"
        >
          <TechGalaxyScene />
        </motion.div>
      </div>
    </section>
  );
};

