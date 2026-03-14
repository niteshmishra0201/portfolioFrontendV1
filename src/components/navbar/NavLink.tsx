"use client";

import { motion } from "framer-motion";

type NavLinkProps = {
  label: string;
  active?: boolean;
  onClick: () => void;
};

export const NavLink = ({ label, active, onClick }: NavLinkProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative text-xs font-medium text-slate-300 transition-colors hover:text-accent-cyan"
    >
      <span className="inline-flex items-center gap-1">
        {label}
        {active && (
          <span className="h-1 w-1 rounded-full bg-accent-cyan shadow-neon-cyan" aria-hidden />
        )}
      </span>
      <motion.span
        layoutId="nav-underline"
        className="absolute inset-x-0 -bottom-1 mx-auto h-px w-full origin-center bg-gradient-to-r from-accent-purple via-accent-cyan to-accent-amber"
        initial={false}
        animate={{ opacity: active ? 1 : 0, scaleX: active ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        aria-hidden
      />
    </button>
  );
};

