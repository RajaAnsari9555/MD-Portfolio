"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  CheckIcon,
  GraduationCapIcon,
  MapPinIcon,
} from "../components/Icons";

const goals = [
  "Master advanced JavaScript, TypeScript, React.js & Next.js",
  "Deepen expertise in Python Django, Node.js, databases & system design",
  "Strengthen DSA and algorithmic problem-solving skills",
  "Grow as a Full Stack Engineer in a product-based company or MNC",
  "Target compensation: ₹5–10 LPA",
];

const infoItems = [
  {
    icon: <MapPinIcon className="w-6 h-6 text-pink-400" />,
    title: "Location",
    value: "Bengaluru, India",
  },
  {
    icon: <BriefcaseIcon className="w-6 h-6 text-pink-400" />,
    title: "Experience",
    value: "2 Years Professional",
  },
  {
    icon: <GraduationCapIcon className="w-6 h-6 text-pink-400" />,
    title: "Education",
    value: "Computer Science",
  },
];

export default function About() {
  return (
    <main className="page-shell">
      <section className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 sm:mb-16"
        >
          <h1 className="section-heading">About Me</h1>
          <p className="section-subheading">
            Full Stack Developer passionate about building scalable, high-craft
            web applications
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 mb-12 items-start">
          {/* Identity Card harmonized with studio portrait */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 glass-card flex flex-col items-center text-center"
          >
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 mb-6">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-500 via-red-500 to-orange-500 p-[2px] opacity-80"
              >
                <div className="w-full h-full rounded-full bg-[#050507]" />
              </motion.div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/15">
                <Image
                  src="/MD.png"
                  alt="MD Raja Ansari"
                  fill
                  sizes="208px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <h2 className="text-2xl font-bold text-white">MD Raja Ansari</h2>
            <p className="text-pink-400 font-semibold text-sm mt-1">
              Full Stack Developer • Next.js &amp; Django
            </p>
            <p className="text-white/65 text-sm mt-3 leading-relaxed">
              Turning complex business workflows into fast, intuitive SaaS
              products from Bengaluru, India.
            </p>

            <div className="w-full grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-white/10">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3 flex items-center gap-2.5 text-left">
                <div className="relative w-9 h-9 rounded-lg bg-white/95 shrink-0 overflow-hidden">
                  <Image
                    src="/company logo/digigo.png"
                    alt="DigiGo Plus logo"
                    fill
                    sizes="36px"
                    className="object-contain p-1"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] text-white/55">Current Role</div>
                  <div className="text-sm font-semibold text-white truncate">
                    DigiGo Plus
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3 flex items-center gap-2.5 text-left">
                <div className="relative w-9 h-9 rounded-lg bg-white/95 shrink-0 overflow-hidden">
                  <Image
                    src="/company logo/omnexia.png"
                    alt="Omnexia Technology logo"
                    fill
                    sizes="36px"
                    className="object-contain p-1"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] text-white/55">Former Lead</div>
                  <div className="text-sm font-semibold text-white truncate">
                    Omnexia Tech
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold text-sm hover:brightness-110 transition-all"
            >
              <span>Get In Touch</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-card">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Background
              </h2>
              <div className="space-y-4 text-white/85 text-base sm:text-lg leading-relaxed">
                <p>
                  Full Stack Developer with 2 years of professional experience,
                  based in Bengaluru, India. Specialized in building scalable
                  SaaS applications using Next.js, React, Python Django,
                  Node.js, and PostgreSQL.
                </p>
                <p>
                  Previously worked at{" "}
                  <span className="text-pink-400 font-semibold">
                    Omnexia Technology
                  </span>{" "}
                  as Team Lead for 8 months, and currently working at{" "}
                  <span className="text-pink-400 font-semibold">
                    DigiGo Plus Marketing Pvt Ltd
                  </span>{" "}
                  as a Full Stack Developer.
                </p>
                <p>
                  Passionate about creating production-grade applications with
                  clean architecture, optimal database performance, and
                  exceptional user experience.
                </p>
              </div>
            </div>

            <div className="glass-card">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Career Goals
              </h2>
              <ul className="space-y-3 text-white/85 text-base sm:text-lg">
                {goals.map((goal) => (
                  <li key={goal} className="flex items-start gap-3">
                    <CheckIcon className="w-4 h-4 text-pink-500 mt-1.5 shrink-0" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Personal Info Cards */}
        <div className="grid sm:grid-cols-3 gap-6">
          {infoItems.map((item, idx) => (
            <InfoCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              value={item.value}
              delay={0.1 * idx}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

function InfoCard({
  icon,
  title,
  value,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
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
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500/20 to-red-500/20 border border-pink-500/30 flex items-center justify-center mb-3">
        {icon}
      </div>
      <h3 className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-1.5">
        {title}
      </h3>
      <p className="text-white text-lg sm:text-xl font-bold">{value}</p>
    </motion.div>
  );
}
