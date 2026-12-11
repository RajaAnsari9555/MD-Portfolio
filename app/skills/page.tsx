"use client";

import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ThreeAccentCanvas from "../components/ThreeAccentCanvas";
import {
  CloseIcon,
  CodeIcon,
  DatabaseIcon,
  ServerIcon,
  ShieldIcon,
  WrenchIcon,
  ZapIcon,
} from "../components/Icons";

interface SkillItem {
  name: string;
  level: number;
  note: string;
}

interface SkillCategory {
  title: string;
  summary: string;
  icon: ReactNode;
  skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    summary:
      "Production React & Next.js interfaces engineered for responsiveness, accessibility, and motion polish.",
    icon: <CodeIcon className="w-5 h-5 text-pink-400" />,
    skills: [
      { name: "React.js", level: 90, note: "Hooks, component patterns, state optimization" },
      { name: "Next.js", level: 88, note: "App Router, SSR/RSC, performance & routing" },
      { name: "JavaScript", level: 90, note: "ESNext, async flows, DOM & canvas APIs" },
      { name: "TypeScript", level: 85, note: "Strict typing, generics, API contracts" },
      { name: "Tailwind CSS", level: 90, note: "Responsive design systems & custom tokens" },
      { name: "HTML5 / CSS3", level: 95, note: "Semantic markup, grid/flex, animations" },
    ],
  },
  {
    title: "Backend Development",
    summary:
      "Scalable APIs and business logic across Python Django and Node.js ecosystems.",
    icon: <ServerIcon className="w-5 h-5 text-pink-400" />,
    skills: [
      { name: "Node.js", level: 90, note: "Event-driven APIs, streams, workers" },
      { name: "Express.js", level: 90, note: "Middleware, validation, error handling" },
      { name: "Python", level: 82, note: "Clean OOP, data processing, automation" },
      { name: "Django", level: 82, note: "ORM, DRF APIs, auth, multi-tenant SaaS" },
      { name: "REST APIs", level: 95, note: "Versioned endpoints, pagination, caching" },
      { name: "GraphQL", level: 70, note: "Typed schemas, resolvers, query batching" },
    ],
  },
  {
    title: "Database Management",
    summary:
      "Relational and document data modeling with indexing and query optimization.",
    icon: <DatabaseIcon className="w-5 h-5 text-pink-400" />,
    skills: [
      { name: "PostgreSQL", level: 88, note: "Complex joins, indexing, query tuning" },
      { name: "MongoDB", level: 90, note: "Aggregation pipelines, schema design" },
      { name: "Redis", level: 75, note: "Caching, pub/sub, rate limiting" },
      { name: "Prisma ORM", level: 80, note: "Migrations, type-safe queries" },
      { name: "MySQL", level: 75, note: "Normalized schemas, transactions" },
    ],
  },
  {
    title: "Authentication & Security",
    summary:
      "Defense-in-depth access control, session security, and tenant isolation.",
    icon: <ShieldIcon className="w-5 h-5 text-pink-400" />,
    skills: [
      { name: "JWT", level: 90, note: "Access/refresh rotation, token verification" },
      { name: "OAuth 2.0", level: 85, note: "Social login & third-party token flows" },
      { name: "RBAC", level: 85, note: "Granular clinic, instructor & admin roles" },
      { name: "Session Management", level: 90, note: "HTTP-only cookies, CSRF protection" },
      { name: "bcrypt / Hashing", level: 90, note: "Salted hashing & credential hygiene" },
    ],
  },
  {
    title: "Real-time & Integration",
    summary:
      "Low-latency bidirectional messaging, payment gateways, and AI service pipelines.",
    icon: <ZapIcon className="w-5 h-5 text-pink-400" />,
    skills: [
      { name: "Socket.IO", level: 90, note: "Live notifications, chat & rooms" },
      { name: "WebRTC", level: 70, note: "Peer-to-peer media & signaling basics" },
      { name: "AI APIs", level: 80, note: "Recommendation engines & structured prompts" },
      { name: "Payment Gateways", level: 85, note: "Razorpay checkout & webhook verification" },
      { name: "Third-party APIs", level: 90, note: "Webhooks, retries, idempotency" },
    ],
  },
  {
    title: "DevOps & Tools",
    summary:
      "Containerized deployments, cloud infrastructure, and CI/CD release workflows.",
    icon: <WrenchIcon className="w-5 h-5 text-pink-400" />,
    skills: [
      { name: "Git / GitHub", level: 95, note: "Branching workflows, PR reviews" },
      { name: "Docker", level: 80, note: "Multi-stage builds & compose stacks" },
      { name: "AWS", level: 75, note: "EC2, S3, RDS & production hosting" },
      { name: "CI/CD", level: 80, note: "Automated lint, test & deploy pipelines" },
      { name: "GitHub Actions", level: 85, note: "Workflow automation & release checks" },
    ],
  },
];

const additionalTools = [
  "Postman",
  "VS Code",
  "Jira",
  "Agile / Scrum",
  "Figma",
  "Jest",
  "React Testing Library",
  "Webpack",
  "Vite",
  "NPM / Yarn",
  "Linux",
  "Nginx",
];

export default function Skills() {
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const selectedCategory =
    skillCategories.find((c) => c.title === selectedTitle) ?? null;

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
    <main className="page-shell">
      <section className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-14"
        >
          <h1 className="section-heading">Technical Skills</h1>
          <p className="section-subheading">
            Technologies, architectures, and engineering tools I build with —
            select any category to expand notes inline
          </p>
        </motion.div>

        {/* Inline Three.js Skill Deep-Dive Panel (Replaces Modal) */}
        <div ref={spotlightRef} className="mb-8">
          <AnimatePresence mode="wait">
            {selectedCategory && (
              <motion.div
                key={selectedCategory.title}
                initial={{ opacity: 0, y: -12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.985 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-3xl border border-pink-500/35 bg-black/70 backdrop-blur-2xl p-6 sm:p-8 shadow-[0_24px_80px_rgba(236,72,153,0.18)]"
              >
                <ThreeAccentCanvas />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3.5">
                      <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500/20 to-red-500/20 border border-pink-500/35 flex items-center justify-center shrink-0">
                        {selectedCategory.icon}
                      </span>
                      <div>
                        <h2 className="text-2xl sm:text-3xl font-black text-white">
                          {selectedCategory.title}
                        </h2>
                        <p className="text-sm sm:text-base text-white/75 mt-0.5">
                          {selectedCategory.summary}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedTitle(null)}
                      aria-label="Close skill breakdown"
                      className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 text-white/80 hover:text-white hover:bg-white/20 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    >
                      <CloseIcon className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {selectedCategory.skills.map((skill, idx) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        className="p-4 rounded-2xl bg-white/5 border border-white/10"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-base font-bold text-white">
                            {skill.name}
                          </span>
                          <span className="text-sm font-bold text-pink-400 tabular-nums">
                            {skill.level}%
                          </span>
                        </div>
                        <p className="text-xs text-white/65 mb-3">
                          {skill.note}
                        </p>
                        <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: 0.6, delay: 0.05 + idx * 0.04 }}
                            className="h-full bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 rounded-full"
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {skillCategories.map((category, idx) => (
            <SkillCard
              key={category.title}
              category={category}
              delay={idx * 0.08}
              isSelected={selectedTitle === category.title}
              onSelect={() => handleSelect(category.title)}
            />
          ))}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-12 glass-card"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">
            Additional Skills &amp; Tools
          </h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {additionalTools.map((skill) => (
              <motion.span
                key={skill}
                whileHover={{ scale: 1.07, y: -2 }}
                className="px-5 py-2.5 bg-gradient-to-r from-pink-500/15 to-red-500/15 text-white border border-pink-500/30 rounded-full text-sm font-medium"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}

function SkillCard({
  category,
  delay,
  isSelected,
  onSelect,
}: {
  category: SkillCategory;
  delay: number;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -5 }}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      aria-expanded={isSelected}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className={`backdrop-blur-xl rounded-3xl p-6 sm:p-8 h-full flex flex-col cursor-pointer group text-left transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-pink-500/60 ${
        isSelected
          ? "bg-black/70 border-2 border-pink-500/70 shadow-[0_20px_70px_rgba(236,72,153,0.22)]"
          : "bg-black/45 border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.45)] hover:bg-black/60 hover:border-pink-500/40"
      }`}
    >
      <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3.5">
          <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-pink-500/20 to-red-500/20 border border-pink-500/30 flex items-center justify-center shrink-0">
            {category.icon}
          </span>
          <h3 className="text-xl font-bold bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent group-hover:from-pink-300 group-hover:to-white transition-all">
            {category.title}
          </h3>
        </div>

        <span className="text-[11px] font-semibold text-white/60 group-hover:text-pink-300 transition-colors shrink-0">
          {isSelected ? "Active" : "Details →"}
        </span>
      </div>

      <div className="space-y-4 flex-1">
        {category.skills.map((skill, idx) => (
          <div key={skill.name}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-white/90 font-medium">{skill.name}</span>
              <span className="text-pink-400 font-semibold tabular-nums">
                {skill.level}%
              </span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.08 + idx * 0.04, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 rounded-full"
              />
            </div>
          </div>
        ))}
      </div>
    </motion.article>
  );
}
