"use client";

import { motion } from "framer-motion";
import ExperienceCard from "../components/ExperienceCard";

export default function Experience() {
  return (
    <main className="page-shell">
      <section className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 sm:mb-16"
        >
          <h1 className="section-heading">Experience</h1>
          <p className="section-subheading">
            Professional journey, leadership experience, and production impact —
            click any role card to expand details inline
          </p>
        </motion.div>

        <div className="relative md:pl-8 space-y-10">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-2.5 top-6 bottom-6 w-0.5 bg-gradient-to-b from-pink-500 via-red-500/60 to-transparent"
          />

          <div className="relative">
            <span
              aria-hidden="true"
              className="hidden md:block absolute -left-[30px] top-8 w-4 h-4 rounded-full bg-pink-500 border-4 border-[#050507] shadow-[0_0_16px_rgba(236,72,153,0.8)]"
            />
            <ExperienceCard
              company="DigiGo Plus Marketing Pvt Ltd"
              role="Full Stack Developer"
              period="Present"
              duration="Current Position"
              description="Building and scaling the DigiGo Care healthcare SaaS platform serving 10,000+ users using Next.js, PostgreSQL, Python, and Django. Leading development of real-time notifications, AI integrations, clinic management systems, inventory tracking, and production cloud infrastructure."
              achievements={[
                "Built and deployed features serving 10,000+ active users",
                "Engineered full-stack modules with Next.js, Python Django, and PostgreSQL",
                "Implemented real-time chat and notifications using Socket.IO",
                "Integrated AI APIs for intelligent healthcare recommendations",
                "Optimized database queries reducing response time by 40%",
                "Managed AWS infrastructure and automated CI/CD pipelines",
              ]}
              tech={[
                "Next.js",
                "PostgreSQL",
                "Python",
                "Django",
                "Socket.IO",
                "AWS",
                "AI APIs",
                "Docker",
              ]}
              logoImage="/company logo/digigo.png"
              delay={0.05}
            />
          </div>

          <div className="relative">
            <span
              aria-hidden="true"
              className="hidden md:block absolute -left-[30px] top-8 w-4 h-4 rounded-full bg-red-500 border-4 border-[#050507] shadow-[0_0_16px_rgba(239,68,68,0.7)]"
            />
            <ExperienceCard
              company="Omnexia Technology"
              role="Team Lead"
              period="8 Months"
              duration="Feb 2026 – Sep 2026"
              description="Led a team of developers in building enterprise applications. Architected scalable solutions, established coding standards, mentored junior developers, and coordinated cross-functional sprint deliveries on schedule."
              achievements={[
                "Led team of 5 developers to deliver 3 major projects",
                "Established coding standards and review checklists",
                "Mentored 2 junior developers to mid-level readiness",
                "Improved code review process reducing bugs by 30%",
                "Coordinated cross-functional teams for timely releases",
              ]}
              tech={[
                "React.js",
                "Node.js",
                "PostgreSQL",
                "Docker",
                "Git",
                "Agile",
              ]}
              logoImage="/company logo/omnexia.png"
              certificateImage="/experience/omnexia.png"
              delay={0.15}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
