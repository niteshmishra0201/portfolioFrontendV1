"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  {
    label: "Email",
    href: "mailto:nitesh.mishra0201@gmail.com",
    icon: Mail
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/niteshmishra0201",
    icon: Linkedin
  },
  {
    label: "GitHub",
    href: "https://github.com/niteshmishra0201",
    icon: Github
  }
];

export const SocialLinks = () => {
  return (
    <div className="flex flex-wrap gap-2 text-[11px] text-slate-300">
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.a
            key={item.label}
            href={item.href}
            target={item.label === "Email" ? undefined : "_blank"}
            rel={item.label === "Email" ? undefined : "noreferrer"}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.05 * index }}
            whileHover={{
              y: -2,
              scale: 1.02
            }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 transition hover:border-accent-cyan/80 hover:text-accent-cyan"
          >
            <Icon className="h-3.5 w-3.5" />
            {item.label}
          </motion.a>
        );
      })}
    </div>
  );
};

