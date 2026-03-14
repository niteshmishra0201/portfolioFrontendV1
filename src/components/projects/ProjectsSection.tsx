"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

type Project = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  tech: string[];
  features: string[];
  github?: string;
  live?: string;
};

const PROJECTS: Project[] = [
  {
    id: "tradenova",
    name: "TradeNova",
    subtitle: "AI Trading Assistant Platform",
    description:
      "AI-powered trading assistant that provides conversational market insights, portfolio analytics, and intelligent trading suggestions.",
    tech: ["Next.js", "React", "Node.js", "Express", "MongoDB", "AI APIs", "Tailwind CSS"],
    features: [
      "AI chatbot for stock and market insights",
      "Portfolio analytics dashboard",
      "Data-driven trading suggestions"
    ],
    github: "#",
    live: "#"
  },
  {
    id: "interviewai",
    name: "InterviewAI",
    subtitle: "AI Mock Interview Platform",
    description:
      "AI-powered platform that simulates technical interviews and delivers structured feedback on communication and problem solving.",
    tech: ["Next.js", "React", "Node.js", "AI APIs", "Tailwind CSS"],
    features: [
      "AI-generated interview questions",
      "Response evaluation and scoring",
      "Feedback system to track progress"
    ],
    github: "#",
    live: "#"
  },
  {
    id: "backend-ledger",
    name: "Backend Ledger",
    subtitle: "Financial Transaction API",
    description:
      "Backend service providing RESTful APIs for managing financial transactions and ledger records with reliability.",
    tech: ["Node.js", "Express", "MongoDB", "REST APIs"],
    features: [
      "Transaction and ledger management",
      "Account balance tracking",
      "Financial record management"
    ],
    github: "#",
    live: "#"
  }
];

export const ProjectsSection = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 0;
      const progress = Math.min(Math.max((viewportHeight - rect.top) / (viewportHeight * 1.5), 0), 1);

      gsap.to(container, {
        y: -10 * progress,
        duration: 0.4,
        ease: "power2.out",
        overwrite: "auto"
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleOpenModal = (project: Project) => {
    setActiveProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setActiveProject(null);
  };

  return (
    <section id="projects" className="relative py-20 sm:py-24 lg:py-32">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent-cyan">
              Featured Projects
            </p>
            <h2
              id="projects-title"
              className="mt-2 text-lg font-semibold tracking-tight text-slate-50 sm:text-xl"
            >
              Some of the platforms I have built using full-stack and AI technologies.
            </h2>
          </div>
          <p className="max-w-md text-[11px] text-slate-400">
            Each project is designed as a product in its own right—pairing robust engineering with
            considered UX for real-world impact.
          </p>
        </motion.div>

        <div ref={containerRef}>
          <motion.div
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.12 }}
          >
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.name}
                subtitle={project.subtitle}
                description={project.description}
                tech={project.tech}
                onViewCaseStudy={() => handleOpenModal(project)}
                onOpenGithub={() => {
                  if (project.github) window.open(project.github, "_blank", "noreferrer");
                }}
                onOpenLive={() => {
                  if (project.live) window.open(project.live, "_blank", "noreferrer");
                }}
              />
            ))}
          </motion.div>
        </div>

        <ProjectModal project={activeProject} isOpen={isModalOpen} onClose={handleCloseModal} />
      </div>
    </section>
  );
};

