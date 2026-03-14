"use client";

import { motion } from "framer-motion";
import { ArchitectureCard } from "./ArchitectureCard";

export const ArchitectureSection = () => {
  return (
    <section
      id="architecture"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8"
      aria-labelledby="architecture-title"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent-cyan">
            Engineering Architecture
          </p>
          <h2
            id="architecture-title"
            className="mt-2 text-lg font-semibold tracking-tight text-slate-50 sm:text-xl"
          >
            How I design scalable full stack systems.
          </h2>
          <p className="mt-3 max-w-md text-[11px] text-slate-400">
            A high-level view of how frontend, backend, data, and AI layers work together across my
            platforms.
          </p>
        </div>
        <p className="max-w-xs text-[11px] text-slate-500">
          Each diagram is a simplified snapshot of the architecture—useful for discussing trade-offs
          and scaling paths.
        </p>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <ArchitectureCard
          title="TradeNova · AI Trading Assistant"
          description="AI-powered trading assistant platform with conversational insights and portfolio analytics."
          layers={[
            {
              name: "User",
              description: "Trader interacting through web experience across devices."
            },
            {
              name: "Next.js Frontend",
              description: "React-based UI for chat, dashboards, and live market views."
            },
            {
              name: "Node.js / Express API",
              description: "Orchestrates requests, risk checks, and data aggregation."
            },
            {
              name: "MongoDB Database",
              description: "Stores portfolios, historical trades, and analytics snapshots."
            },
            {
              name: "AI APIs (LLM Integration)",
              description: "LLM layer for conversational insights and trading suggestions."
            }
          ]}
          features={[
            "AI chatbot interface",
            "Portfolio analytics dashboard",
            "Real-time trading insights"
          ]}
          tech={["Next.js", "React", "Node.js", "Express", "MongoDB", "AI APIs"]}
        />

        <ArchitectureCard
          title="InterviewAI · Mock Interview Platform"
          description="AI-driven technical interview simulator with automated feedback."
          layers={[
            {
              name: "User",
              description: "Candidate practicing interviews via browser."
            },
            {
              name: "Next.js Frontend",
              description: "Delivers question flows, timers, and recording interfaces."
            },
            {
              name: "Node.js Backend",
              description: "Coordinates sessions, persists attempts, and calls AI services."
            },
            {
              name: "AI APIs",
              description: "Generates questions and evaluates responses using LLMs."
            },
            {
              name: "Response Evaluation Engine",
              description: "Scores answers and structures feedback for the candidate."
            }
          ]}
          features={[
            "AI-generated interview questions",
            "Answer evaluation",
            "Feedback generation"
          ]}
          tech={["Next.js", "React", "Node.js", "AI APIs"]}
        />

        <ArchitectureCard
          title="Backend Ledger · Financial REST API"
          description="Backend-first service for managing transactions and account ledgers."
          layers={[
            {
              name: "Client Application",
              description: "External clients or services calling REST endpoints."
            },
            {
              name: "Node.js / Express API",
              description: "Exposes secure RESTful endpoints for ledger operations."
            },
            {
              name: "MongoDB Database",
              description: "Persists transactions, balances, and audit trails."
            }
          ]}
          features={["Transaction APIs", "Account management", "Financial records"]}
          tech={["Node.js", "Express", "MongoDB", "REST APIs"]}
        />
      </div>
    </section>
  );
};

