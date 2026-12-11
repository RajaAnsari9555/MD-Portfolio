"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative z-10 min-h-screen flex flex-col">
        {children}
      </div>
    </MotionConfig>
  );
}
