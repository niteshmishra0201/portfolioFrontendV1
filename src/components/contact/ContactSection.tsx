"use client";

import { motion } from "framer-motion";
import { ContactForm } from "./ContactForm";
import { SocialLinks } from "./SocialLinks";

export const ContactSection = () => {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20 lg:px-8"
      aria-labelledby="contact-title"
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
            Contact &amp; Collaboration
          </p>
          <h2
            id="contact-title"
            className="mt-2 text-lg font-semibold tracking-tight text-slate-50 sm:text-xl"
          >
            Let&apos;s build something amazing together.
          </h2>
          <p className="mt-3 max-w-md text-[11px] text-slate-400">
            I’m always open to discussing new opportunities, collaborations, and exciting projects
            in full stack development and AI. If you have an idea or opportunity, feel free to reach
            out.
          </p>
        </div>
        <p className="max-w-xs text-[11px] text-slate-500">
          Based in Mumbai, India — working with teams and partners globally across time zones.
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-4"
        >
          <div className="glass-panel border-slate-800/80 bg-slate-950/80 px-4 py-4 text-[11px] text-slate-300 shadow-[0_0_36px_rgba(15,23,42,1)] sm:px-5 sm:py-5">
            <p className="text-xs font-semibold text-slate-100">Direct contact</p>
            <div className="mt-2 space-y-1 text-[11px]">
              <p>
                <span className="text-slate-500">Email:</span>{" "}
                <a
                  href="mailto:nitesh.mishra0201@gmail.com"
                  className="text-accent-cyan hover:underline"
                >
                  nitesh.mishra0201@gmail.com
                </a>
              </p>
              <p>
                <span className="text-slate-500">Phone:</span>{" "}
                <a href="tel:+917021977638" className="text-accent-cyan hover:underline">
                  +91 70219 77638
                </a>
              </p>
              <p>
                <span className="text-slate-500">LinkedIn:</span>{" "}
                <a
                  href="https://www.linkedin.com/in/niteshmishra0201"
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent-cyan hover:underline"
                >
                  linkedin.com/in/niteshmishra0201
                </a>
              </p>
              <p>
                <span className="text-slate-500">GitHub:</span>{" "}
                <a
                  href="https://github.com/niteshmishra0201"
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent-cyan hover:underline"
                >
                  github.com/niteshmishra0201
                </a>
              </p>
            </div>
            <div className="mt-3">
              <SocialLinks />
            </div>
            <div className="mt-4">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-[11px] font-medium text-slate-200 transition hover:border-accent-amber/80 hover:text-accent-amber"
              >
                Download Resume
              </button>
            </div>
          </div>
        </motion.div>

        <ContactForm />
      </div>
    </section>
  );
};

