"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import ThreeAccentCanvas from "./ThreeAccentCanvas";
import { CheckIcon } from "./Icons";

interface ExperienceCardProps {
  company: string;
  role: string;
  period: string;
  duration: string;
  description: string;
  achievements: string[];
  tech: string[];
  logoImage?: string;
  icon?: ReactNode;
  certificateImage?: string;
  delay?: number;
}

export default function ExperienceCard({
  company,
  role,
  period,
  duration,
  description,
  achievements,
  tech,
  logoImage,
  icon,
  certificateImage,
  delay = 0,
}: ExperienceCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay }}
      onClick={() => setExpanded((prev) => !prev)}
      role="button"
      tabIndex={0}
      aria-expanded={expanded}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setExpanded((prev) => !prev);
        }
      }}
      className={`relative overflow-hidden backdrop-blur-xl rounded-3xl p-6 sm:p-8 transition-all duration-300 cursor-pointer group text-left focus:outline-none focus:ring-2 focus:ring-pink-500/60 ${
        expanded
          ? "bg-black/65 border-2 border-pink-500/60 shadow-[0_24px_80px_rgba(236,72,153,0.18)]"
          : "bg-black/45 border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.45)] hover:bg-black/55 hover:border-pink-500/40"
      }`}
    >
      {expanded && <ThreeAccentCanvas />}

      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 mb-6 border-b border-white/10">
          <div className="flex items-start gap-4">
            {logoImage ? (
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/95 border border-white/25 shrink-0 shadow-lg overflow-hidden">
                <Image
                  src={logoImage}
                  alt={`${company} logo`}
                  fill
                  sizes="64px"
                  className="object-contain p-2"
                />
              </div>
            ) : (
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-pink-500/25 via-red-500/20 to-orange-500/20 border border-pink-500/35 flex items-center justify-center text-pink-300 shrink-0 shadow-lg shadow-pink-500/10">
                {icon}
              </div>
            )}
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight group-hover:text-pink-300 transition-colors">
                {company}
              </h3>
              <p className="text-pink-400 text-lg sm:text-xl font-semibold mt-1">
                {role}
              </p>
            </div>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end gap-2 sm:gap-1.5 self-start">
            <span className="text-white/95 text-sm font-semibold px-4 py-1.5 bg-white/10 rounded-full border border-white/20">
              {period}
            </span>
            <span className="text-white/55 text-xs font-medium">{duration}</span>
          </div>
        </div>

        <p className="text-white/85 mb-6 leading-relaxed text-base sm:text-lg">
          {description}
        </p>

        {/* Preview Highlights (Always Visible) */}
        <div className="mb-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-pink-400/90 mb-3">
            Key Achievements
          </h4>
          <ul className="space-y-2.5">
            {(expanded ? achievements : achievements.slice(0, 3)).map(
              (achievement) => (
                <li
                  key={achievement}
                  className="text-white/85 flex items-start gap-3 text-sm sm:text-base"
                >
                  <CheckIcon className="w-4 h-4 text-pink-500 mt-1 shrink-0" />
                  <span>{achievement}</span>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Inline Expanded Details (Certificate & Full Context) */}
        <AnimatePresence initial={false}>
          {expanded && certificateImage && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-4 pb-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-3">
                  Verified Completion Certificate
                </h4>
                <div className="relative aspect-[16/10] max-w-xl rounded-2xl overflow-hidden border border-white/20 bg-black/60 shadow-xl">
                  <Image
                    src={certificateImage}
                    alt={`${company} certificate`}
                    fill
                    sizes="(max-width: 768px) 100vw, 576px"
                    className="object-contain p-2"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <span
                key={t}
                className="px-3.5 py-1.5 bg-gradient-to-r from-pink-500/15 to-red-500/15 text-white border border-pink-500/30 rounded-full text-xs sm:text-sm font-medium"
              >
                {t}
              </span>
            ))}
          </div>

          <span className="text-xs font-semibold text-pink-300/90 group-hover:text-pink-200 shrink-0">
            {expanded ? "Collapse details ↑" : "Expand details ↓"}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
