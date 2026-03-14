"use client";

import { motion } from "framer-motion";
import { AlgorithmCard } from "./AlgorithmCard";
import { StatsCounter } from "./StatsCounter";
import { Github, Code2, Link2 } from "lucide-react";

export const DSASection = () => {
  return (
    <section
      id="dsa"
      className="relative mt-24 scroll-mt-28 py-20 sm:mt-28 sm:py-24 lg:mt-32 lg:py-32"
    >
      <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent-cyan">
              Problem Solving &amp; Algorithms
            </p>
            <h2
              id="dsa-title"
              className="mt-2 text-lg font-semibold tracking-tight text-slate-50 sm:text-xl"
            >
              Strengthening problem-solving skills through Data Structures and Algorithms.
            </h2>
            <p className="mt-3 max-w-md text-[11px] text-slate-400">
              Focused practice across search, recursion, backtracking, hashing, and sorting keeps my
              reasoning sharp when designing real-world systems.
            </p>
          </div>
          <p className="max-w-xs text-[11px] text-slate-500">
            This section surfaces how I approach algorithmic thinking beyond just competitive coding.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AlgorithmCard
            title="Binary Search"
            description="Efficient search in sorted spaces with logarithmic complexity."
            problems={["Searching in sorted arrays", "Optimized lookup problems"]}
          />
          <AlgorithmCard
            title="Recursion"
            description="Breaking problems down into smaller self-similar subproblems."
            problems={["Recursive problem solving", "Backtracking preparation"]}
          />
          <AlgorithmCard
            title="Backtracking"
            description="Exploring and pruning decision trees for combinatorial search."
            problems={["Subsets", "Permutations", "Combinatorial problems"]}
          />
          <AlgorithmCard
            title="Hashing"
            description="Constant-time lookups using hash maps for structured data."
            problems={["Hash maps", "Frequency counting", "Fast lookups"]}
          />
          <AlgorithmCard
            title="Sorting Algorithms"
            description="Understanding trade-offs between simple and advanced sorting techniques."
            problems={[
              "Bubble / Selection / Insertion",
              "Merge Sort",
              "Quick Sort and variants"
            ]}
          />
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.1fr)]">
          <div className="flex flex-col gap-3 sm:flex-row">
            <StatsCounter label="Problems Solved" value={250} />
            <StatsCounter label="Algorithms Practiced" value={40} />
            <StatsCounter label="Projects Built" value={15} />
          </div>

          <div className="glass-panel flex flex-col gap-3 border-slate-800/80 bg-slate-950/80 px-4 py-3 text-[11px] text-slate-300 shadow-[0_0_30px_rgba(15,23,42,1)]">
            <p className="text-xs font-semibold text-slate-100">Coding Profiles</p>
            <p className="text-[10px] text-slate-400">
              Links to platforms where I explore problems, share code, and experiment with ideas.
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-200 transition hover:border-accent-cyan/80 hover:text-accent-cyan"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-200 transition hover:border-accent-amber/80 hover:text-accent-amber"
              >
                <Code2 className="h-3.5 w-3.5" />
                LeetCode
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-200 transition hover:border-accent-purple/80 hover:text-accent-purple"
              >
                <Link2 className="h-3.5 w-3.5" />
                HackerRank
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

