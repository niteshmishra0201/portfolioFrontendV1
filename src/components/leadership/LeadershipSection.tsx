"use client";

import { motion } from "framer-motion";
import { LeadershipCard } from "./LeadershipCard";

export const LeadershipSection = () => {
  return (
    <section
      id="leadership"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8"
      aria-labelledby="leadership-title"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent-cyan">
            Leadership &amp; Community
          </p>
          <h2
            id="leadership-title"
            className="mt-2 text-lg font-semibold tracking-tight text-slate-50 sm:text-xl"
          >
            Building impact through leadership and collaboration.
          </h2>
          <p className="mt-3 max-w-md text-[11px] text-slate-400">
            Beyond code, I care about how teams coordinate, how communities grow, and how projects
            are communicated.
          </p>
        </div>
        <p className="max-w-xs text-[11px] text-slate-500">
          Roles that highlight communication, ownership, and community impact during my journey.
        </p>
      </motion.div>

      <motion.div
        className="grid gap-4 md:grid-cols-2"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.12 }}
      >
        <LeadershipCard
          role="Public Relations Head"
          organization="ECSSA · SLRTCE"
          description="Managed public relations and social media communication for the Electronics and Computer Science Student Association."
          responsibilities={[
            "Handled event promotions",
            "Improved community engagement",
            "Managed digital communication"
          ]}
        />
        <LeadershipCard
          role="Active Member"
          organization="DLLE Program"
          description="Participated in community outreach and social initiatives as part of the DLLE program."
          responsibilities={[
            "Community participation",
            "Team collaboration",
            "Social awareness initiatives"
          ]}
        />
      </motion.div>
    </section>
  );
};

