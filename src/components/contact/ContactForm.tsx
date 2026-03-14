"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

type Status = "idle" | "submitting" | "success";

export const ContactForm = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus("submitting");

    setTimeout(() => {
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    }, 600);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="glass-panel flex flex-col gap-3 border-slate-800/80 bg-slate-950/80 px-4 py-4 text-[11px] text-slate-100 shadow-[0_0_38px_rgba(15,23,42,1)] sm:px-5 sm:py-5"
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="text-[10px] font-medium text-slate-300">
          Name
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-100 outline-none placeholder:text-slate-500 focus:border-accent-cyan/80"
          placeholder="Your name"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-[10px] font-medium text-slate-300">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-100 outline-none placeholder:text-slate-500 focus:border-accent-cyan/80"
          placeholder="you@example.com"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="message" className="text-[10px] font-medium text-slate-300">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="resize-none rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-100 outline-none placeholder:text-slate-500 focus:border-accent-cyan/80"
          placeholder="Tell me about the opportunity, collaboration, or idea…"
        />
      </div>

      <div className="mt-1 flex items-center justify-between gap-3">
        <p className="max-w-[60%] text-[10px] text-slate-500">
          This is a mock submission for now. In production, this will connect to an email or API
          endpoint.
        </p>
        <motion.button
          type="submit"
          disabled={status === "submitting"}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={cn(
            "inline-flex items-center justify-center rounded-full px-4 py-2 text-[11px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
            "bg-gradient-to-r from-accent-purple to-accent-cyan text-slate-950 shadow-neon-purple hover:from-accent-purple hover:to-accent-amber",
            status === "submitting" && "opacity-80 cursor-wait"
          )}
        >
          {status === "success" ? "Message sent" : "Send message"}
        </motion.button>
      </div>
    </motion.form>
  );
};

