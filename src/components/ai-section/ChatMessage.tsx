"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/utils/cn";

type ChatMessageProps = {
  role: "user" | "assistant";
  children: ReactNode;
};

const messageVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 }
};

export const ChatMessage = ({ role, children }: ChatMessageProps) => {
  const isUser = role === "user";
  return (
    <motion.div
      variants={messageVariants}
      className={cn(
        "flex w-full gap-2 text-[11px]",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-3 py-2 leading-relaxed",
          isUser
            ? "bg-gradient-to-r from-accent-purple to-accent-cyan text-slate-950 shadow-neon-purple"
            : "glass-panel border-slate-800/80 bg-slate-950/80 text-slate-200"
        )}
      >
        {children}
      </div>
    </motion.div>
  );
};

