"use client";

import { motion } from "framer-motion";
import SkillGrid from "@/components/SkillGrid";
import { skills } from "@/lib/skills";
export default function About() {
  return (
    <main className="min-h-screen px-8 md:px-20 pt-40 pb-32">
      {/* Section 1 — Big Statement */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-7xl font-semibold tracking-tight leading-[1.1] max-w-4xl"
      >
        Full-Stack Developer.
        <br />
        Product-Minded Engineer.
      </motion.h1>

      {/* Section 2 — Story */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-16 max-w-3xl space-y-6 text-lg text-black/70 leading-relaxed"
      >
        <p>
          I’m a Computer Science graduate building scalable Software Systems using
          modern web technologies. My focus is not just writing code — but
          designing systems that solve real business problems.
        </p>

        <p>
          Currently working as a Back End Developer, building scalable APIs and
          backend systems.
        </p>

        <p>
          I enjoy building full-stack applications from database architecture to
          deployment, with clean APIs, secure authentication, and scalable
          backend logic.
        </p>
      </motion.div>

      {/* Section 3 — Philosophy */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-24 max-w-4xl"
      >
        <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">
          How I Think About Building
        </h2>

        <p className="mt-6 text-lg text-black/70 max-w-3xl leading-relaxed">
          I prioritize architecture, scalability, and maintainability. Clean
          backend structure, structured database design, secure authentication
          flows, and thoughtful UI systems are core to how I approach
          development.
        </p>
      </motion.div>

      {/* Section 4 — Currently Building */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-24"
      >
        <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">
          Currently Building
        </h2>

        <ul className="mt-8 space-y-4 text-lg text-black/70">
          <li>• Futsal Booking SaaS Platform</li>
          {/* <li>• AI-powered Task Manager App</li>
          <li>• Scalable API architectures with NestJS</li> */}
        </ul>
      </motion.div>

      {/* Skills Section */}
      <div className="mt-24">
        <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">
          Technologies I Work With
        </h2>

        <SkillGrid skills={skills} />
      </div>
    </main>
  );
}
