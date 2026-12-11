"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRightIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./Icons";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Experience", href: "/experience" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

const projectLinks = [
  { name: "DigiGo Care", href: "https://digigocare.com/" },
  { name: "SkillUp Platform", href: "https://skillup-1-s65l.onrender.com/" },
  { name: "Typeverse", href: "https://typing-race-multiplayer.vercel.app/" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 mt-auto border-t border-white/10 bg-black/70 backdrop-blur-2xl text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-white/20 group-hover:border-pink-400/60 transition-colors">
                <Image
                  src="/MD.png"
                  alt="MD Raja Ansari"
                  fill
                  sizes="44px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <p className="text-base font-black tracking-tight bg-gradient-to-r from-pink-400 via-red-400 to-orange-400 bg-clip-text text-transparent">
                  MD RAJA ANSARI
                </p>
                <p className="text-xs text-white/60 font-medium tracking-wider uppercase">
                  Full Stack Developer
                </p>
              </div>
            </Link>

            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              Full Stack Engineer with 2+ years of experience building scalable
              SaaS platforms and real-time web products with Next.js, React,
              Python Django, Node.js, and PostgreSQL.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.linkedin.com/in/md-raja-ansari-b9292b299/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-10 h-10 rounded-xl bg-white/8 border border-white/15 flex items-center justify-center text-white/80 hover:text-white hover:border-pink-400/50 hover:bg-pink-500/15 transition-all"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/RajaAnsari9555"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-10 h-10 rounded-xl bg-white/8 border border-white/15 flex items-center justify-center text-white/80 hover:text-white hover:border-pink-400/50 hover:bg-pink-500/15 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="mailto:mdrajaansari9555@gmail.com"
                aria-label="Send email"
                className="w-10 h-10 rounded-xl bg-white/8 border border-white/15 flex items-center justify-center text-white/80 hover:text-white hover:border-pink-400/50 hover:bg-pink-500/15 transition-all"
              >
                <MailIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-pink-400 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-pink-300 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Live Projects */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-pink-400 mb-4">
              Live Projects
            </h3>
            <ul className="space-y-2.5">
              {projectLinks.map((project) => (
                <li key={project.href}>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-pink-300 transition-colors group"
                  >
                    <span>{project.name}</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5 text-white/40 group-hover:text-pink-300 transition-colors" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-pink-400 mb-4">
              Contact Info
            </h3>
            <a
              href="mailto:mdrajaansari9555@gmail.com"
              className="flex items-center gap-3 text-sm text-white/75 hover:text-pink-300 transition-colors break-all"
            >
              <MailIcon className="w-4 h-4 text-pink-400 shrink-0" />
              <span>mdrajaansari9555@gmail.com</span>
            </a>
            <a
              href="tel:+919555964719"
              className="flex items-center gap-3 text-sm text-white/75 hover:text-pink-300 transition-colors"
            >
              <PhoneIcon className="w-4 h-4 text-pink-400 shrink-0" />
              <span>+91 95559 64719</span>
            </a>
            <div className="flex items-center gap-3 text-sm text-white/75">
              <MapPinIcon className="w-4 h-4 text-pink-400 shrink-0" />
              <span>Bengaluru, Karnataka, India</span>
            </div>

            <div className="pt-2">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-xs font-medium text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Open to Full Stack Opportunities
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© 2026 MD Raja Ansari. All rights reserved.</p>
          <p>Crafted with Next.js, Three.js &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
