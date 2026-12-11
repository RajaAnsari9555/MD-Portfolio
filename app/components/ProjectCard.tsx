"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowUpRightIcon,
  CheckIcon,
  GithubIcon,
  GlobeIcon,
} from "./Icons";

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
  features: string[];
  tech: string[];
  icon: ReactNode;
  image?: string;
  github?: string;
  live?: string;
}

interface ProjectCardProps extends ProjectItem {
  delay?: number;
  isSelected?: boolean;
  onSelect?: () => void;
}

export default function ProjectCard({
  title,
  category,
  description,
  features,
  tech,
  icon,
  image,
  github,
  live,
  delay = 0,
  isSelected = false,
  onSelect,
}: ProjectCardProps) {
  const hasGithub = Boolean(github && github !== "#");
  const hasLive = Boolean(live && live !== "#");

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5 }}
      onClick={onSelect}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      aria-expanded={onSelect ? isSelected : undefined}
      onKeyDown={
        onSelect
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect();
              }
            }
          : undefined
      }
      className={`backdrop-blur-xl rounded-3xl overflow-hidden flex flex-col h-full transition-all duration-300 group text-left ${
        onSelect ? "cursor-pointer focus:outline-none focus:ring-2 focus:ring-pink-500/60" : ""
      } ${
        isSelected
          ? "bg-black/70 border-2 border-pink-500/70 shadow-[0_20px_70px_rgba(236,72,153,0.22)]"
          : "bg-black/45 border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.45)] hover:border-pink-500/40 hover:bg-black/60"
      }`}
    >
      {/* Visual Preview Header */}
      <div className="relative h-52 sm:h-56 w-full border-b border-white/10 overflow-hidden shrink-0">
        {image ? (
          <Image
            src={image}
            alt={`${title} preview`}
            fill
            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-pink-500/20 via-red-500/20 to-orange-500/20 flex items-center justify-center text-pink-300">
            {icon}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
        <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-xs font-semibold text-white/90">
            <span className="text-pink-400">{icon}</span>
            <span>{category}</span>
          </span>

          {onSelect && (
            <span className="text-[11px] font-semibold text-white/75 group-hover:text-pink-300 transition-colors">
              {isSelected ? "Viewing Details" : "Inspect →"}
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col">
        <h3 className="text-2xl font-bold text-white mb-2.5 group-hover:text-pink-300 transition-colors">
          {title}
        </h3>
        <p className="text-white/75 mb-5 leading-relaxed text-sm sm:text-[15px]">
          {description}
        </p>

        <div className="mb-5">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-pink-400/90 mb-2.5">
            Key Highlights
          </h4>
          <ul className="space-y-2">
            {features.slice(0, 4).map((feature) => (
              <li
                key={feature}
                className="text-white/80 text-sm flex items-start gap-2.5"
              >
                <CheckIcon className="w-4 h-4 text-pink-500 mt-0.5 shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-4 border-t border-white/10">
          <div className="mb-4">
            <div className="flex flex-wrap gap-1.5">
              {tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 bg-gradient-to-r from-pink-500/15 to-red-500/15 text-white/90 border border-pink-500/25 rounded-full text-xs font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {hasGithub && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white/10 border border-white/20 text-white rounded-xl hover:bg-white/20 transition-all text-sm font-semibold"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            )}

            {hasLive && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-xl hover:brightness-110 transition-all text-sm font-semibold shadow-lg shadow-pink-500/20"
              >
                <GlobeIcon className="w-4 h-4" />
                <span>Live Site</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
