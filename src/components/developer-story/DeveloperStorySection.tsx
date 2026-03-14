"use client";

import { motion } from "framer-motion";
import { Timeline } from "./Timeline";

const sectionVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 }
};

export const DeveloperStorySection = () => {
  return (
    <section
      id="story"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8"
      aria-labelledby="developer-story-title"
    >
      <motion.div
        className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={sectionVariants}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="space-y-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent-cyan">
              Developer Story
            </p>
            <h2
              id="developer-story-title"
              className="mt-2 text-lg font-semibold tracking-tight text-slate-50 sm:text-xl"
            >
              My journey into full stack and AI development.
            </h2>
          </div>

          <div className="glass-panel relative overflow-hidden border-slate-800/80 bg-slate-950/70 p-6 sm:p-7">
            <div className="pointer-events-none absolute -left-24 top-0 h-40 w-40 rounded-full bg-accent-purple/40 blur-3xl" />
            <div className="pointer-events-none absolute -right-16 bottom-0 h-40 w-40 rounded-full bg-accent-cyan/40 blur-3xl" />

            <div className="relative flex items-center gap-5">
              <div className="relative h-20 w-20 shrink-0 rounded-2xl border border-slate-700/70 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 shadow-neon-purple sm:h-24 sm:w-24">
                <div className="absolute inset-[3px] rounded-xl bg-gradient-to-br from-accent-purple/30 via-slate-900 to-accent-cyan/30" />
                <div className="relative flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-slate-950/80 to-slate-900/80 text-lg font-semibold text-slate-100">
                  <span className="bg-gradient-to-r from-accent-purple to-accent-cyan bg-clip-text text-transparent">
                    NM
                  </span>
                </div>
              </div>

              <div className="space-y-1 text-left">
                <p className="text-xs font-semibold text-slate-100">Nitesh Mishra</p>
                <p className="text-[11px] text-slate-400">Full Stack Developer • AI Builder</p>
                <p className="text-[11px] text-slate-500">Mumbai, India</p>
              </div>
            </div>

            <div className="relative mt-5 space-y-3 text-sm leading-relaxed text-slate-300">
              <p>
                I am a full-stack developer focused on building AI-powered platforms. My work
                combines scalable web architecture with intelligent automation.
              </p>
              <p>
                From building an AI trading assistant to creating mock interview simulators, I enjoy
                solving real-world problems using technology.
              </p>
              <p>
                I focus on developing high-performance applications using the MERN stack, Next.js,
                and modern cloud technologies.
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute -left-20 top-0 h-40 w-40 rounded-full bg-accent-purple/25 blur-3xl" />
          <div className="pointer-events-none absolute right-0 bottom-0 h-40 w-40 rounded-full bg-accent-cyan/25 blur-3xl" />

          <div className="relative">
            <Timeline />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

