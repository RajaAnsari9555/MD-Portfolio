"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import ProjectShowcase from "./components/ProjectShowcase";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  CodeIcon,
  DatabaseIcon,
  LayersIcon,
  ServerIcon,
  TerminalIcon,
  UsersIcon,
  ZapIcon,
} from "./components/Icons";

const techBadges = [
  "Next.js",
  "React",
  "TypeScript",
  "Python & Django",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
];

const stats = [
  { number: "2+", label: "Years Experience", icon: <CalendarIcon className="w-6 h-6" /> },
  { number: "10K+", label: "Users Impacted", icon: <UsersIcon className="w-6 h-6" /> },
  { number: "3", label: "Live Products", icon: <LayersIcon className="w-6 h-6" /> },
  { number: "40%", label: "Query Speedup", icon: <ZapIcon className="w-6 h-6" /> },
];

const services = [
  {
    icon: <CodeIcon className="w-6 h-6 text-pink-400" />,
    title: "Frontend Engineering",
    description:
      "Building responsive, high-performance interfaces with Next.js, React, and TypeScript tailored for conversion and speed.",
    features: [
      "Next.js App Router & SSR",
      "Responsive & Accessible UI",
      "Core Web Vitals Optimization",
      "Framer Motion & Three.js",
    ],
  },
  {
    icon: <ServerIcon className="w-6 h-6 text-pink-400" />,
    title: "Backend Architecture",
    description:
      "Designing reliable APIs and data models with Python, Django, Node.js, PostgreSQL, and Redis for production workloads.",
    features: [
      "Django & Node.js REST APIs",
      "PostgreSQL & MongoDB Schemas",
      "JWT, OAuth & RBAC Security",
      "Query Tuning & Caching",
    ],
  },
  {
    icon: <DatabaseIcon className="w-6 h-6 text-pink-400" />,
    title: "Full Stack SaaS Delivery",
    description:
      "End-to-end execution from system design to cloud deployment, including real-time sockets, payments, and AI workflows.",
    features: [
      "Multi-tenant SaaS Platforms",
      "Real-time Socket.IO & WebSockets",
      "Razorpay & AI API Integrations",
      "Docker, CI/CD & AWS",
    ],
  },
];

export default function Home() {
  return (
    <main className="relative z-10">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Side - Editorial Hero Content */}
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 bg-black/50 backdrop-blur-xl border border-white/15 rounded-3xl p-6 sm:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2.5 px-4 py-2 bg-gradient-to-r from-pink-500/20 to-red-500/20 border border-pink-500/35 rounded-full mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-pink-300 font-semibold text-xs sm:text-sm tracking-wide">
                  Available for Full Stack Developer Roles
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl sm:text-6xl xl:text-7xl font-black text-white mb-6 leading-[1.05] tracking-tight"
              >
                I’m a{" "}
                <span className="bg-gradient-to-r from-pink-400 via-red-400 to-orange-400 bg-clip-text text-transparent">
                  Full Stack
                </span>{" "}
                Developer
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-base sm:text-lg md:text-xl text-white/80 mb-8 leading-relaxed max-w-2xl"
              >
                Building scalable web platforms that pair crisp UI engineering
                with resilient backends. Experienced with Next.js, React, Python
                Django, PostgreSQL, and Node.js.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38 }}
                className="flex flex-wrap gap-2 mb-8"
              >
                {techBadges.map((name) => (
                  <span
                    key={name}
                    className="px-3.5 py-1.5 bg-white/8 border border-white/15 rounded-xl text-white/90 font-medium text-xs sm:text-sm hover:border-pink-500/40 transition-colors"
                  >
                    {name}
                  </span>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.46 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-4 bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 text-white font-bold rounded-2xl shadow-xl shadow-pink-500/25 hover:shadow-pink-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all text-base sm:text-lg"
                >
                  <span>View My Work</span>
                  <ArrowRightIcon className="w-5 h-5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-7 sm:px-8 py-4 bg-white/10 backdrop-blur-md border border-white/25 text-white font-bold rounded-2xl hover:bg-white/15 hover:border-white/40 hover:scale-[1.02] active:scale-[0.98] transition-all text-base sm:text-lg"
                >
                  Contact Me
                </Link>
              </motion.div>

              {/* Scroll Indicator */}
              <motion.a
                href="#stats"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-8 inline-flex items-center gap-3 text-white/60 hover:text-pink-300 transition-colors group"
              >
                <span className="w-5 h-8 rounded-full border border-white/35 group-hover:border-pink-400 flex items-start justify-center p-1">
                  <motion.span
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                    className="w-1 h-2 rounded-full bg-pink-400"
                  />
                </span>
                <span className="text-xs sm:text-sm font-medium tracking-wide">
                  Scroll to animate background &amp; explore
                </span>
              </motion.a>
            </motion.div>

            {/* Right Side - MD.png Studio Portrait Card + Key Metrics */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="lg:col-span-5 flex flex-col gap-4"
            >
              <div className="relative bg-black/50 backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-5 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
                {/* Ambient crimson/pink studio rim glow behind portrait */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-pink-500/20 via-transparent to-red-500/20 blur-xl opacity-70 pointer-events-none"
                />

                <div className="relative aspect-[4/4.2] w-full rounded-2xl overflow-hidden border border-white/15 bg-[#08080c]">
                  <Image
                    src="/MD.png"
                    alt="MD Raja Ansari"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-lg font-black text-white tracking-tight">
                        MD Raja Ansari
                      </p>
                      <p className="text-xs text-pink-300 font-semibold uppercase tracking-wider">
                        Full Stack Engineer
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-xs font-medium text-white/90">
                      <TerminalIcon className="w-3.5 h-3.5 text-pink-400" />
                      <span>MERN &amp; Django</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/55 backdrop-blur-xl border border-white/15 rounded-2xl p-4 sm:p-5 shadow-xl">
                  <div className="text-[11px] uppercase tracking-wider text-pink-400 font-semibold mb-1">
                    Experience
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-white">
                    2+ Years
                  </div>
                  <div className="text-xs text-white/60 mt-1">
                    SaaS &amp; Enterprise
                  </div>
                </div>

                <div className="bg-black/55 backdrop-blur-xl border border-white/15 rounded-2xl p-4 sm:p-5 shadow-xl">
                  <div className="text-[11px] uppercase tracking-wider text-pink-400 font-semibold mb-1">
                    Location
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-white">
                    Bengaluru
                  </div>
                  <div className="text-xs text-white/60 mt-1">
                    Karnataka, India
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, idx) => (
              <StatCard
                key={stat.label}
                number={stat.number}
                label={stat.label}
                icon={stat.icon}
                delay={idx * 0.08}
              />
            ))}
          </div>
        </div>
      </section>

      {/* What I Do Section */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="text-center mb-14 sm:mb-16"
          >
            <h2 className="section-heading">What I Do</h2>
            <p className="section-subheading">
              End-to-end engineering across modern frontends, scalable APIs, and
              production cloud deployments
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, idx) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                features={service.features}
                delay={idx * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="text-center mb-12 sm:mb-14"
          >
            <h2 className="section-heading">Featured Projects</h2>
            <p className="section-subheading">
              Click any project to expand its full architecture breakdown inline
              or open the live deployment
            </p>
          </motion.div>

          <ProjectShowcase />

          <div className="text-center mt-12">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-md border border-white/25 text-white font-bold rounded-2xl hover:bg-white/20 hover:scale-[1.02] active:scale-[0.98] transition-all text-base sm:text-lg"
            >
              <span>Explore Full Project Breakdown</span>
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="section-gradient p-8 sm:p-14 text-center"
          >
            <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-pink-500/25 to-red-500/25 border border-pink-400/35 flex items-center justify-center text-pink-300">
              <TerminalIcon className="w-7 h-7" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white mb-5">
              Let’s Work Together
            </h2>
            <p className="text-base sm:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              I’m currently open to Full Stack Developer opportunities and
              impactful engineering teams. Let’s build something reliable.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 sm:py-5 bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 text-white font-bold rounded-2xl shadow-2xl shadow-pink-500/30 hover:shadow-pink-500/55 hover:scale-[1.03] active:scale-[0.98] transition-all text-lg"
            >
              <span>Get In Touch</span>
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

function StatCard({
  number,
  label,
  icon,
  delay,
}: {
  number: string;
  label: string;
  icon: React.ReactNode;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -4 }}
      className="glass-card text-center h-full flex flex-col items-center justify-center hover:border-pink-500/35"
    >
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500/20 to-red-500/20 border border-pink-500/30 flex items-center justify-center text-pink-400 mb-3">
        {icon}
      </div>
      <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent mb-1">
        {number}
      </div>
      <div className="text-xs sm:text-sm text-white/70 font-medium">
        {label}
      </div>
    </motion.div>
  );
}

function ServiceCard({
  icon,
  title,
  description,
  features,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  delay: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -6 }}
      className="glass-card h-full flex flex-col hover:bg-black/55 hover:border-pink-500/35"
    >
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500/20 to-red-500/20 border border-pink-500/30 flex items-center justify-center mb-5">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-white/75 leading-relaxed text-sm sm:text-base mb-6">
        {description}
      </p>
      <ul className="space-y-2.5 mt-auto pt-4 border-t border-white/10">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2.5 text-sm text-white/80"
          >
            <CheckIcon className="w-4 h-4 text-pink-500 mt-0.5 shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
