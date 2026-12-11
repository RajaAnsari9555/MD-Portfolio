"use client";

import { motion } from "framer-motion";
import ProjectShowcase from "../components/ProjectShowcase";

export default function Projects() {
  return (
    <main className="page-shell">
      <section className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-14"
        >
          <h1 className="section-heading">Featured Projects</h1>
          <p className="section-subheading">
            Real-world applications I’ve architected, built, and deployed —
            select any card to expand its full breakdown inline
          </p>
        </motion.div>

        <ProjectShowcase />
      </section>
    </main>
  );
}
