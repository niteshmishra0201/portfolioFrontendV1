"use client";

import { motion } from "framer-motion";
import { AICard } from "./AICard";
import { AIAssistant } from "./AIAssistant";

export const AISection = () => {
  return (
    <section
      id="ai"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8"
      aria-labelledby="ai-title"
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
            AI Innovation
          </p>
          <h2
            id="ai-title"
            className="mt-2 text-lg font-semibold tracking-tight text-slate-50 sm:text-xl"
          >
            Building intelligent platforms using AI and modern web technologies.
          </h2>
          <p className="mt-3 max-w-md text-[11px] text-slate-400">
            From conversational trading assistants to mock interview evaluators, AI runs through the
            experiences I design and ship.
          </p>
        </div>
        <p className="max-w-xs text-[11px] text-slate-500">
          This section highlights AI-native features and includes a live portfolio assistant you can
          chat with.
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-stretch">
        <div className="space-y-4">
          <AICard
            title="TradeNova · AI Trading Assistant"
            description="Conversational AI layer on top of market data and portfolio analytics."
            bullets={[
              "AI chatbot for trading insights",
              "Market analysis conversations",
              "Data-driven trading suggestions"
            ]}
          />
          <AICard
            title="InterviewAI · Mock Interview Platform"
            description="AI-powered practice environment for technical interviews."
            bullets={[
              "AI-generated interview questions",
              "Response evaluation system",
              "Intelligent feedback engine"
            ]}
          />
        </div>

        <div>
          <AIAssistant />
        </div>
      </div>
    </section>
  );
};

