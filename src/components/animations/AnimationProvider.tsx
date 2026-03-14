"use client";

import { ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { pageVariants } from "@/animations/pageTransitions";

type Props = {
  children: ReactNode;
};

export const AnimationProvider = ({ children }: Props) => {
  const pathname = usePathname();

  return (
    <LayoutGroup>
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="min-h-screen"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </LayoutGroup>
  );
};

