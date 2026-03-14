"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";
import { MagneticButton } from "@/components/ui/MagneticButton";

const NeuralNetwork = dynamic(
  () => import("@/three/neural-network/NeuralNetwork").then((m) => m.NeuralNetwork),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 -z-10 bg-slate-950/90" />
  }
);

const TypewriterText = ({ text }: { text: string }) => {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let frame: number;
    let index = 0;

    const step = () => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index < text.length) {
        frame = window.setTimeout(step, 40);
      }
    };

    step();

    return () => {
      window.clearTimeout(frame);
    };
  }, [text]);

  return (
    <span className="relative inline-flex items-center gap-1 text-sm text-slate-300 sm:text-base">
      <span>{displayed}</span>
      <span className="h-4 w-[2px] animate-pulse bg-accent-cyan sm:h-5" />
    </span>
  );
};

export const HeroSection = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pb-16 pt-24 sm:px-6 lg:px-8"
    >
      {mounted && <NeuralNetwork />}

      <div className="pointer-events-none absolute inset-0 bg-radial-faded opacity-90 mix-blend-screen" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="inline-flex items-center gap-3 rounded-full border border-slate-700/70 bg-slate-950/70 px-4 py-2 text-[11px] text-slate-300 backdrop-blur-xl"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan shadow-neon-cyan" />
          <span>Mumbai, India</span>
          <span className="text-slate-600">/</span>
          <span>Full Stack Developer • AI Builder</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
          className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
        >
          <span className="block text-slate-200">Hi, I&apos;m Nitesh Mishra</span>
          <span className="mt-2 block bg-gradient-to-r from-accent-purple via-accent-cyan to-accent-amber bg-clip-text text-transparent">
            I build intelligent platforms.
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.25 }}
          className="mt-4"
        >
          <TypewriterText text="I build intelligent platforms using MERN + Next.js + AI." />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.35 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            data-cursor="magnetic"
            as="button"
            onClick={() => {
              const el = document.getElementById("projects");
              el?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            variant="primary"
          >
            View Projects
          </MagneticButton>

          <MagneticButton
            data-cursor="magnetic"
            as="a"
            href="#"
            variant="ghost"
          >
            Download Resume
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.6 }}
          className="pointer-events-none mt-16"
        >
          <ScrollIndicator />
        </motion.div>
      </div>
    </section>
  );
};
