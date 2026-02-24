"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col justify-center px-8 md:px-20 pt-32">

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-8xl font-semibold tracking-tight leading-[1.05]"
      >
        Designing and building<br />
        scalable<br />
        software systems.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-8 text-lg md:text-xl text-black/60 max-w-xl"
      >
        I design and develop production-ready applications using
        React, Next.js, Node.js, and PostgreSQL —
        engineered for performance and scale.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-10 flex gap-6"
      >
        <a
          href="/projects"
          className="px-6 py-3 bg-black text-white rounded-full text-sm font-medium transition hover:opacity-80"
        >
          View Work
        </a>

        <a
          href="/contact"
          className="px-6 py-3 border border-black/20 rounded-full text-sm font-medium transition hover:bg-black hover:text-white"
        >
          Let’s Talk
        </a>
      </motion.div>

    </main>
  );
}
