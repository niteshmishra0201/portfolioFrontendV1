import type { Variants, Transition } from "framer-motion";

const defaultTransition: Transition = {
  duration: 0.5,
  ease: [0.22, 0.68, 0, 1]
};

export const pageVariants: Variants = {
  initial: {
    opacity: 0,
    y: 24,
    scale: 0.98
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: defaultTransition
  },
  exit: {
    opacity: 0,
    y: -16,
    scale: 0.98,
    transition: defaultTransition
  }
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 }
};

export const staggerContainer = (stagger = 0.12, delay = 0) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay
    }
  }
});

