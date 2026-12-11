"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import ProjectCard, { type ProjectItem } from "./ProjectCard";
import ThreeAccentCanvas from "./ThreeAccentCanvas";
import {
  ActivityIcon,
  ArrowUpRightIcon,
  BookOpenIcon,
  CheckIcon,
  CloseIcon,
  GithubIcon,
  GlobeIcon,
  KeyboardIcon,
} from "./Icons";

const PROJECTS: ProjectItem[] = [
  {
    title: "DigiGo Care",
    category: "Healthcare SaaS",
    description:
      "A comprehensive healthcare SaaS platform serving 10,000+ users. Includes clinic management, appointment scheduling, inventory tracking, patient records, website builder, real-time notifications, and AI-powered health recommendations.",
    features: [
      "Clinic & appointment management",
      "Real-time notifications via Socket.IO",
      "AI-powered health recommendations",
      "Inventory tracking & custom website builder",
      "Role-based access control & AWS deployment",
    ],
    tech: ["Next.js", "PostgreSQL", "Python", "Django", "Socket.IO", "AWS"],
    icon: <ActivityIcon className="w-4 h-4" />,
    image: "/project/digigocare.png",
    live: "https://digigocare.com/",
    github: "https://github.com/RajaAnsari9555",
  },
  {
    title: "SkillUp",
    category: "EdTech Platform",
    description:
      "An EdTech platform built for online learning and skill development. Features comprehensive course management, secure Razorpay checkout, AI-powered course discovery, interactive quizzes, and progress analytics.",
    features: [
      "Course management system",
      "Razorpay payment integration",
      "AI-powered course discovery",
      "Interactive practice modules & progress tracking",
      "Dedicated student & instructor portals",
    ],
    tech: ["Next.js", "PostgreSQL", "Razorpay", "AI APIs", "Prisma"],
    icon: <BookOpenIcon className="w-4 h-4" />,
    image: "/project/skillup.png",
    live: "https://skillup-1-s65l.onrender.com/",
    github: "https://github.com/RajaAnsari9555",
  },
  {
    title: "Typeverse",
    category: "Real-Time Arena",
    description:
      "A modern typing practice arena designed to boost speed and accuracy. Features real-time WPM telemetry, difficulty tiers, custom themes, competitive multiplayer rooms, and developer syntax practice.",
    features: [
      "Real-time WPM & accuracy calculation",
      "Multiple difficulty levels & custom themes",
      "Global leaderboard & multiplayer rooms",
      "Detailed performance telemetry",
      "Coding syntax practice mode",
    ],
    tech: ["React.js", "Node.js", "WebSocket", "MongoDB", "Redis"],
    icon: <KeyboardIcon className="w-4 h-4" />,
    image: "/project/typeverse.png",
    live: "https://typing-race-multiplayer.vercel.app/",
    github: "https://github.com/RajaAnsari9555",
  },
];

export default function ProjectShowcase() {
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const selectedProject =
    PROJECTS.find((p) => p.title === selectedTitle) ?? null;

  const handleSelect = (title: string) => {
    setSelectedTitle((prev) => {
      const next = prev === title ? null : title;
      if (next && spotlightRef.current) {
        window.requestAnimationFrame(() => {
          spotlightRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
          });
        });
      }
      return next;
    });
  };

  return (
    <div className="space-y-8">
      {/* Inline Three.js Spotlight Panel (Replaces Modal) */}
      <div ref={spotlightRef}>
        <AnimatePresence mode="wait">
          {selectedProject && (
            <motion.div
              key={selectedProject.title}
              initial={{ opacity: 0, y: -12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.985 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-3xl border border-pink-500/35 bg-black/70 backdrop-blur-2xl p-6 sm:p-8 shadow-[0_24px_80px_rgba(236,72,153,0.18)]"
            >
              <ThreeAccentCanvas />

              <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
                {selectedProject.image && (
                  <div className="lg:col-span-5">
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/15 bg-black shadow-xl">
                      <Image
                        src={selectedProject.image}
                        alt={`${selectedProject.title} spotlight`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                )}

                <div
                  className={
                    selectedProject.image ? "lg:col-span-7" : "lg:col-span-12"
                  }
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-400/30 text-xs font-semibold text-pink-300 mb-2">
                        {selectedProject.icon}
                        <span>{selectedProject.category}</span>
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-white">
                        {selectedProject.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedTitle(null)}
                      aria-label="Close project details"
                      className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 text-white/80 hover:text-white hover:bg-white/20 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    >
                      <CloseIcon className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-white/85 text-sm sm:text-base leading-relaxed mb-5">
                    {selectedProject.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-2 mb-5">
                    {selectedProject.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-2 text-sm text-white/85"
                      >
                        <CheckIcon className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full bg-gradient-to-r from-pink-500/20 to-red-500/20 border border-pink-500/30 text-xs font-medium text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {selectedProject.live && (
                      <a
                        href={selectedProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 text-white font-bold text-sm shadow-lg shadow-pink-500/25 hover:brightness-110 transition-all"
                      >
                        <GlobeIcon className="w-4 h-4" />
                        <span>Visit Live Site</span>
                        <ArrowUpRightIcon className="w-4 h-4" />
                      </a>
                    )}
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/20 transition-all"
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>View GitHub</span>
                        <ArrowUpRightIcon className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3-Column Balanced Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
        {PROJECTS.map((project, idx) => (
          <ProjectCard
            key={project.title}
            {...project}
            delay={idx * 0.08}
            isSelected={selectedTitle === project.title}
            onSelect={() => handleSelect(project.title)}
          />
        ))}
      </div>
    </div>
  );
}
