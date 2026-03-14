"use client";

import { FormEvent, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChatMessage } from "./ChatMessage";
import { cn } from "@/utils/cn";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const initialMessages: Message[] = [
  {
    id: 1,
    role: "assistant",
    content:
      "Hi, I’m Nitesh’s portfolio assistant. Ask me about his projects, tech stack, or resume."
  }
];

const examples = [
  '"What projects has Nitesh built?"',
  '"What technologies does he know?"',
  '"Show his resume."'
];

const respond = (input: string): string => {
  const text = input.toLowerCase();

  if (text.includes("project")) {
    return [
      "Here are some of Nitesh’s featured projects:",
      "",
      "• TradeNova – AI trading assistant with conversational market insights, portfolio analytics, and data-driven trading suggestions.",
      "• InterviewAI – AI mock interview platform with AI-generated questions, response evaluation, and intelligent feedback.",
      "• Backend Ledger – Financial REST API for transaction management, account balances, and ledger records."
    ].join("\n");
  }

  if (text.includes("technolog") || text.includes("tech stack") || text.includes("stack")) {
    return [
      "Nitesh works across the full stack:",
      "",
      "• Frontend: React, Next.js, Tailwind CSS",
      "• Backend: Node.js, Express.js",
      "• Data: MongoDB, PostgreSQL",
      "• AI: LLM APIs, AI chat integrations",
      "• DevOps: AWS, Docker"
    ].join("\n");
  }

  if (text.includes("resume") || text.includes("cv")) {
    return [
      "You can download Nitesh’s resume here:",
      "",
      "[Download Resume](#todo-link)"
    ].join("\n");
  }

  return [
    "I can answer questions about Nitesh’s projects, the technologies he uses, and where to find his resume.",
    "Try asking: What projects has Nitesh built? or What technologies does he know?"
  ].join("\n");
};

export const AIAssistant = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: trimmed
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsThinking(true);

    const replyText = respond(trimmed);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: replyText
        }
      ]);
      setIsThinking(false);
    }, 500);
  };

  return (
    <div className="glass-panel flex h-full flex-col border-slate-800/80 bg-slate-950/80 p-4 text-[11px] text-slate-200 shadow-[0_0_40px_rgba(15,23,42,1)]">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold text-slate-50">Portfolio AI Assistant</p>
          <p className="text-[10px] text-slate-400">
            Ask about projects, technologies, or how Nitesh works.
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-[10px] text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan shadow-neon-cyan" />
          Online
        </span>
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5 text-[10px] text-slate-400">
        {examples.map((ex) => (
          <button
            key={ex}
            type="button"
            className="rounded-full border border-slate-700/70 bg-slate-900/80 px-2.5 py-1 hover:border-accent-cyan/70 hover:text-accent-cyan"
            onClick={() => setInput(ex.replace(/"/g, ""))}
          >
            {ex}
          </button>
        ))}
      </div>

      <div className="relative mb-3 flex-1 overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/80">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent-purple/5 via-transparent to-accent-cyan/5" />
        <motion.div
          layout
          className="relative flex h-full flex-col gap-2 overflow-y-auto px-3 py-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <AnimatePresence initial={false}>
            {messages.map((message) => (
              <ChatMessage key={message.id} role={message.role}>
                {message.content.split("\n").map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
              </ChatMessage>
            ))}
            {isThinking && (
              <ChatMessage role="assistant">
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-cyan" />
                  <span>Thinking…</span>
                </span>
              </ChatMessage>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <form onSubmit={handleSubmit} className="mt-auto flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about projects, tech stack, or resume…"
          className="flex-1 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-100 outline-none placeholder:text-slate-500 focus:border-accent-cyan/80"
        />
        <button
          type="submit"
          className={cn(
            "rounded-full px-4 py-2 text-[11px] font-medium transition",
            "bg-gradient-to-r from-accent-purple to-accent-cyan text-slate-950 shadow-neon-purple hover:from-accent-purple hover:to-accent-amber"
          )}
        >
          Send
        </button>
      </form>
    </div>
  );
};

