"use client";

import { motion } from "framer-motion";

export const ScrollIndicator = () => {
  return (
    <div className="flex flex-col items-center gap-3 text-[11px] text-slate-400">
      <motion.div
        className="relative flex h-10 w-px items-start justify-center overflow-hidden rounded-full bg-slate-700/60"
        aria-hidden="true"
      >
        <motion.div
          className="absolute top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-accent-cyan shadow-neon-cyan"
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: 28, opacity: [0, 1, 0] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>
      <span>Scroll to explore</span>
    </div>
  );
};

