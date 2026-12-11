"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ArrowRightIcon } from "./Icons";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Experience", path: "/experience" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "0%" }}
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 pointer-events-none"
      />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div
            className={`pointer-events-auto rounded-2xl sm:rounded-3xl border backdrop-blur-2xl transition-all duration-300 ${
              scrolled
                ? "bg-black/65 border-white/25 shadow-[0_16px_48px_rgba(0,0,0,0.6)]"
                : "bg-black/40 border-white/15 shadow-[0_10px_32px_rgba(0,0,0,0.4)]"
            }`}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-3">
              {/* Brand Logo */}
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 group shrink-0"
              >
                <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-white/20 group-hover:border-pink-400/70 transition-colors">
                  <Image
                    src="/MD.png"
                    alt="MD Raja Logo"
                    fill
                    sizes="36px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="leading-tight">
                  <div className="text-base sm:text-lg font-black tracking-tight bg-gradient-to-r from-pink-400 via-red-400 to-orange-400 bg-clip-text text-transparent">
                    MD RAJA
                  </div>
                  <div className="text-[10px] text-white/60 font-semibold tracking-[0.18em] uppercase">
                    Full Stack Developer
                  </div>
                </div>
              </Link>

              {/* Desktop Links with Sliding Active Pill */}
              <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
                {navItems.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`relative px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-white/75 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500 to-red-500 shadow-[0_0_24px_rgba(236,72,153,0.45)]"
                        />
                      )}
                      <span className="relative z-10">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Desktop CTA & Mobile Menu Toggle */}
              <div className="flex items-center gap-3">
                <Link
                  href="/contact"
                  className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 rounded-xl text-white font-bold text-sm shadow-lg shadow-pink-500/20 hover:shadow-pink-500/45 hover:scale-[1.03] active:scale-[0.97] transition-all"
                >
                  <span>Let’s Talk</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                  aria-expanded={menuOpen}
                  className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                  >
                    {menuOpen ? (
                      <>
                        <path d="M18 6L6 18" />
                        <path d="M6 6l12 12" />
                      </>
                    ) : (
                      <>
                        <path d="M4 7h16" />
                        <path d="M4 12h16" />
                        <path d="M4 17h16" />
                      </>
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-nav-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden bg-black/92 backdrop-blur-2xl flex flex-col items-center justify-center gap-4 px-6 pt-20"
          >
            {navItems.map((item, idx) => {
              const isActive = pathname === item.path;
              return (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  className="w-full max-w-xs"
                >
                  <Link
                    href={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={`block w-full text-center py-3.5 rounded-2xl text-xl font-bold transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-pink-500 to-red-500 text-white shadow-lg shadow-pink-500/30"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              );
            })}

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 w-full max-w-xs inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 rounded-2xl text-white font-bold text-lg shadow-xl shadow-pink-500/30"
            >
              <span>Let’s Talk</span>
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
