"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { usePathname } from "next/navigation";

const FRAME_COUNT = 240;
const SVG_RADIUS = 78;
const SVG_CIRCUMFERENCE = 2 * Math.PI * SVG_RADIUS;

export default function ScrollAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const targetFrameRef = useRef(0);
  const currentFloatFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const pathname = usePathname();

  const [loading, setLoading] = useState(true);
  const [loadPercent, setLoadPercent] = useState(0);

  // Sync scroll target when route changes
  useEffect(() => {
    const updateFromScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollFraction =
        maxScroll > 0 ? Math.max(0, Math.min(1, scrollTop / maxScroll)) : 0;
      targetFrameRef.current = Math.min(
        FRAME_COUNT - 1,
        Math.round(scrollFraction * (FRAME_COUNT - 1))
      );
    };

    const rafId = window.requestAnimationFrame(updateFromScroll);
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let isMounted = true;
    let rafId = 0;
    let resizeTimeout: ReturnType<typeof setTimeout> | undefined;
    let hideLoaderTimeout: ReturnType<typeof setTimeout> | undefined;

    const setCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      lastDrawnFrameRef.current = -1;
    };

    const renderFrame = (index: number) => {
      const images = imagesRef.current;
      const img = images[index];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = canvas.width / canvas.height;

      // Slight overscan (1.08x) removes source letterbox bars cleanly
      const overscan = 1.08;
      let drawWidth: number;
      let drawHeight: number;

      if (canvasAspect > imgAspect) {
        drawWidth = canvas.width * overscan;
        drawHeight = (canvas.width / imgAspect) * overscan;
      } else {
        drawHeight = canvas.height * overscan;
        drawWidth = canvas.height * imgAspect * overscan;
      }

      const offsetX = (canvas.width - drawWidth) / 2;
      const offsetY = (canvas.height - drawHeight) / 2;

      ctx.fillStyle = "#050507";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      lastDrawnFrameRef.current = index;
    };

    setCanvasSize();

    // Preload all 240 frames once for the entire Next.js app session
    const images: HTMLImageElement[] = [];
    let imagesSettled = 0;
    let loaderDismissed = false;

    const dismissLoader = () => {
      if (loaderDismissed || !isMounted) return;
      loaderDismissed = true;
      setLoadPercent(100);
      hideLoaderTimeout = setTimeout(() => {
        if (isMounted) {
          setLoading(false);
          renderFrame(Math.round(currentFloatFrameRef.current));
        }
      }, 280);
    };

    // Fallback timeout so slow connections never trap the user on the splash screen
    const fallbackTimeout = setTimeout(dismissLoader, 9000);

    const handleImageSettled = (index: number) => {
      if (!isMounted) return;
      imagesSettled++;
      const percent = Math.round((imagesSettled / FRAME_COUNT) * 100);
      setLoadPercent(percent);

      if (index === 0) {
        renderFrame(0);
      }

      if (imagesSettled >= FRAME_COUNT) {
        clearTimeout(fallbackTimeout);
        dismissLoader();
      }
    };

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new window.Image();
      const frameNumber = i.toString().padStart(3, "0");
      img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
      const idx = i - 1;
      img.onload = () => handleImageSettled(idx);
      img.onerror = () => handleImageSettled(idx);
      images.push(img);
    }

    imagesRef.current = images;

    const updateTargetFromScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollFraction =
        maxScroll > 0 ? Math.max(0, Math.min(1, scrollTop / maxScroll)) : 0;

      targetFrameRef.current = Math.min(
        FRAME_COUNT - 1,
        Math.round(scrollFraction * (FRAME_COUNT - 1))
      );
    };

    // Smooth animation loop for buttery frame interpolation
    const animate = () => {
      if (!isMounted) return;

      const diff = targetFrameRef.current - currentFloatFrameRef.current;
      if (Math.abs(diff) > 0.05) {
        currentFloatFrameRef.current += diff * 0.16;
      } else {
        currentFloatFrameRef.current = targetFrameRef.current;
      }

      const nextFrame = Math.max(
        0,
        Math.min(FRAME_COUNT - 1, Math.round(currentFloatFrameRef.current))
      );

      if (nextFrame !== lastDrawnFrameRef.current) {
        renderFrame(nextFrame);
      }

      rafId = window.requestAnimationFrame(animate);
    };

    updateTargetFromScroll();
    rafId = window.requestAnimationFrame(animate);

    const onResize = () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        if (!isMounted) return;
        setCanvasSize();
        updateTargetFromScroll();
        renderFrame(Math.round(currentFloatFrameRef.current));
      }, 100);
    };

    const resizeObserver = new ResizeObserver(() => {
      updateTargetFromScroll();
    });
    resizeObserver.observe(document.documentElement);

    window.addEventListener("scroll", updateTargetFromScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      isMounted = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateTargetFromScroll);
      window.removeEventListener("resize", onResize);
      resizeObserver.disconnect();
      if (resizeTimeout) clearTimeout(resizeTimeout);
      if (hideLoaderTimeout) clearTimeout(hideLoaderTimeout);
      clearTimeout(fallbackTimeout);
    };
  }, []);

  const strokeDashoffset =
    SVG_CIRCUMFERENCE - (loadPercent / 100) * SVG_CIRCUMFERENCE;

  const statusText =
    loadPercent < 35
      ? "Initializing portfolio..."
      : loadPercent < 80
        ? "Loading motion frames..."
        : "Almost ready...";

  return (
    <>
      {/* Fixed 240-frame scroll animation canvas */}
      <div
        aria-hidden="true"
        className="fixed inset-0 w-screen h-screen overflow-hidden bg-[#050507] z-0 pointer-events-none"
      >
        <canvas ref={canvasRef} className="block w-full h-full" />
        {/* Studio edge vignette & readability scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/35 to-black/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(5,5,7,0.72)_100%)]" />
      </div>

      {/* Branded MD.png Loading Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="portfolio-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050507] px-6 select-none overflow-hidden"
          >
            {/* Studio ambient pink/crimson backlights matching MD.png */}
            <div className="absolute -left-24 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-pink-600/20 blur-[120px] pointer-events-none" />
            <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-red-600/20 blur-[120px] pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative flex flex-col items-center"
            >
              {/* Circular MD.png Emblem with SVG Progress Ring */}
              <div className="relative w-44 h-44 flex items-center justify-center mb-8">
                {/* Pulsing outer studio aura */}
                <motion.div
                  animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.6, 0.35] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-2 rounded-full bg-gradient-to-tr from-pink-500/40 via-red-500/35 to-orange-500/30 blur-xl"
                />

                {/* Rotating conic orbit */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full p-[2px] bg-[conic-gradient(from_0deg,rgba(236,72,153,0.9),rgba(239,68,68,0.6),transparent_65%)] opacity-80"
                >
                  <div className="w-full h-full rounded-full bg-[#050507]" />
                </motion.div>

                {/* Progress SVG ring */}
                <svg
                  className="absolute inset-0 w-full h-full -rotate-90"
                  viewBox="0 0 176 176"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="md-loader-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ec4899" />
                      <stop offset="55%" stopColor="#ef4444" />
                      <stop offset="100%" stopColor="#f97316" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="88"
                    cy="88"
                    r={SVG_RADIUS}
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="4"
                  />
                  <circle
                    cx="88"
                    cy="88"
                    r={SVG_RADIUS}
                    fill="none"
                    stroke="url(#md-loader-grad)"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeDasharray={SVG_CIRCUMFERENCE}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-[stroke-dashoffset] duration-150 ease-out"
                  />
                </svg>

                {/* MD.png Portrait */}
                <div className="relative w-34 h-34 rounded-full overflow-hidden border border-white/20 bg-black shadow-2xl">
                  <Image
                    src="/MD.png"
                    alt="MD Raja Ansari"
                    fill
                    priority
                    sizes="136px"
                    className="object-cover object-top scale-105"
                  />
                </div>
              </div>

              {/* Brand Identity */}
              <div className="text-center mb-6">
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight bg-gradient-to-r from-white via-pink-200 to-rose-400 bg-clip-text text-transparent">
                  MD RAJA ANSARI
                </h2>
                <p className="text-xs uppercase tracking-[0.28em] text-pink-400/85 font-semibold mt-1.5">
                  Full Stack Developer
                </p>
              </div>

              {/* Linear Progress Bar + Numeric Counter */}
              <div className="w-64 sm:w-72">
                <div className="flex items-center justify-between text-xs text-white/70 mb-2 font-medium">
                  <span>{statusText}</span>
                  <span className="tabular-nums font-bold text-white">
                    {loadPercent}%
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 transition-[width] duration-150 ease-out"
                    style={{ width: `${loadPercent}%` }}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
