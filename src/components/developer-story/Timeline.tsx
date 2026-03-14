"use client";

import { motion } from "framer-motion";
import { TimelineItem, timelineItemVariants } from "./TimelineItem";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

const TIMELINE_STEPS = [
  {
    year: "2022",
    title: "Engineering Foundations",
    description: "Started engineering in Electronics and Computer Science."
  },
  {
    year: "2023",
    title: "Modern Web & MERN",
    description: "Learned the MERN stack and modern web development practices."
  },
  {
    year: "2024",
    title: "Full Stack & AI",
    description: "Built full-stack applications and began exploring AI integrations."
  },
  {
    year: "2025",
    title: "AI Product Builder",
    description: "Developed AI platforms like TradeNova and InterviewAI."
  },
  {
    year: "2026",
    title: "High-Impact Engineering",
    description: "Preparing for high-impact full stack and AI engineering roles."
  }
];

export const Timeline = () => {
  return (
    <motion.ol
      className="relative space-y-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={containerVariants}
    >
      {TIMELINE_STEPS.map((step, index) => (
        <TimelineItem
          key={step.year}
          year={step.year}
          title={step.title}
          description={step.description}
          isLast={index === TIMELINE_STEPS.length - 1}
        />
      ))}
    </motion.ol>
  );
};

