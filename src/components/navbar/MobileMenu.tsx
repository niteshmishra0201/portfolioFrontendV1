"use client";

import { AnimatePresence, motion } from "framer-motion";
import { NavLink } from "./NavLink";

type Section = {
  id: string;
  label: string;
};

type MobileMenuProps = {
  open: boolean;
  sections: readonly Section[];
  activeId: string;
  onNavigate: (id: any) => void;
  onClose: () => void;
};

export const MobileMenu = ({ open, sections, activeId, onNavigate, onClose }: MobileMenuProps) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-20 bg-slate-950/90 backdrop-blur-2xl md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="mx-auto flex h-full max-w-6xl flex-col px-4 pt-20 pb-8 sm:px-6"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <nav className="flex flex-1 flex-col gap-4 text-left">
              {sections.map((section) => (
                <div key={section.id}>
                  <NavLink
                    label={section.label}
                    active={activeId === section.id}
                    onClick={() => {
                      onNavigate(section.id);
                      onClose();
                    }}
                  />
                </div>
              ))}
            </nav>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

