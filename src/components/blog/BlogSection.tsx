"use client";

import { motion } from "framer-motion";
import { BlogCard } from "./BlogCard";

export const BlogSection = () => {
  return (
    <section
      id="blog"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8"
      aria-labelledby="blog-title"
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
            Tech Blog
          </p>
          <h2
            id="blog-title"
            className="mt-2 text-lg font-semibold tracking-tight text-slate-50 sm:text-xl"
          >
            Sharing insights on full stack development, AI integration, and problem solving.
          </h2>
          <p className="mt-3 max-w-md text-[11px] text-slate-400">
            A space for longer-form thinking about architecture, AI systems, and the lessons learned
            while building products.
          </p>
        </div>
        <p className="max-w-xs text-[11px] text-slate-500">
          These placeholders represent the types of articles and deep dives that will live here.
        </p>
      </motion.div>

      <motion.div
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.12 }}
      >
        <BlogCard
          title="How I Built an AI Trading Assistant"
          description="Exploring the architecture and development process behind the TradeNova AI trading platform."
          topics={["MERN stack architecture", "AI chatbot integration", "Portfolio analytics design"]}
        />
        <BlogCard
          title="Integrating AI Chatbots with MERN Stack"
          description="A practical guide to wiring AI APIs into full stack web applications."
          topics={["AI API integration", "Backend architecture", "Chat interface design"]}
        />
        <BlogCard
          title="My Journey Learning Data Structures and Algorithms"
          description="Notes from learning DSA and building problem solving discipline over time."
          topics={["Binary search", "Recursion", "Backtracking", "Algorithm practice strategies"]}
        />
      </motion.div>
    </section>
  );
};

