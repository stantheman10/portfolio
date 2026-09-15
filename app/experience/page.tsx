"use client";

import { motion } from "framer-motion";

export default function Experience() {
  return (
    <main className="min-h-screen px-8 md:px-20 pt-40 pb-32">
      {/* Page Title */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-7xl font-semibold tracking-tight leading-[1.1] max-w-4xl"
      >
        Experience &
        <br />
        Professional Journey.
      </motion.h1>

      {/* Timeline Container */}
      <div className="mt-24 max-w-4xl space-y-20">
        {/* Job 1 */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row md:justify-between md:items-start">
            <div>
              <h2 className="text-2xl font-semibold">Fullstack Developer</h2>
              <p className="text-black/60 mt-1">Endure Technology Solutions</p>
            </div>

            <span className="text-black/50 text-sm mt-2 md:mt-0">
              April 2026 — present
            </span>
          </div>

          <ul className="mt-6 space-y-4 text-black/70 leading-relaxed">
            <li>• Developed Fullstack Applications using Next.js</li>
            <li>• Implemented secure JWT authentication using Better Auth.</li>
            <li>
              • Implementied White labelling Logic to host multiple clients on a
              single application.
            </li>
            <li>• Integrated third-party APIs and services.</li>
            <li>
              • Designed and managed Prisma database schemas and migrations
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row md:justify-between md:items-start">
            <div>
              <h2 className="text-2xl font-semibold">
                Backend Developer (Intern)
              </h2>
              <p className="text-black/60 mt-1">The Unmarketing Agency</p>
            </div>

            <span className="text-black/50 text-sm mt-2 md:mt-0">
              Dec 2025 — March 2026
            </span>
          </div>

          <ul className="mt-6 space-y-4 text-black/70 leading-relaxed">
            <li>
              • Developed RESTful APIs using NestJS with PostgreSQL and Prisma
              ORM.
            </li>
            <li>
              • Implemented secure JWT authentication integrating Thirdweb
              webhooks.
            </li>
            <li>
              • Architected Redis caching layer improving API response times.
            </li>
            <li>• Established structured logging using Pino logger.</li>
            <li>
              • Designed and managed Prisma database schemas and migrations
            </li>
          </ul>
        </motion.div>

        {/* Job 2 — SaaS Development */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row md:justify-between md:items-start">
            <div>
              <h2 className="text-2xl font-semibold">
                Full-Stack Developer (Independent)
              </h2>
              <p className="text-black/60 mt-1">SaaS & Product Development</p>
            </div>

            <span className="text-black/50 text-sm mt-2 md:mt-0">
              2025 — Present
            </span>
          </div>

          <ul className="mt-6 space-y-4 text-black/70 leading-relaxed">
            <li>
              • Designed and built full-stack SaaS platforms using Next.js,
              NestJS, PostgreSQL, and Prisma.
            </li>
            <li>
              • Implemented secure authentication systems and role-based access
              control.
            </li>
            <li>• Architected scalable database schemas and API structures.</li>
            <li>• Deployed and tested production-ready applications.</li>
          </ul>
        </motion.div>

        {/* Job 3 — Fluxatic Global */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row md:justify-between md:items-start">
            <div>
              <h2 className="text-2xl font-semibold">WordPress Developer</h2>
              <p className="text-black/60 mt-1">Fluxatic Global</p>
            </div>

            <span className="text-black/50 text-sm mt-2 md:mt-0">
              Jan 2025 — March 2025
            </span>
          </div>

          <ul className="mt-6 space-y-4 text-black/70 leading-relaxed">
            <li>
              • Developed custom WordPress themes using PHP, HTML, CSS, and
              JavaScript.
            </li>
            <li>• Built Elementor-based custom components and templates.</li>
            <li>
              • Improved website performance and SEO through optimization
              techniques.
            </li>
            <li>
              • Collaborated with design teams to implement pixel-perfect
              layouts.
            </li>
          </ul>
        </motion.div>

        {/* Job 4 — Pocket Stories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row md:justify-between md:items-start">
            <div>
              <h2 className="text-2xl font-semibold">Shopify Developer</h2>
              <p className="text-black/60 mt-1">Pocket Stories</p>
            </div>

            <span className="text-black/50 text-sm mt-2 md:mt-0">
              Jun 2024 — Jul 2024
            </span>
          </div>

          <ul className="mt-6 space-y-4 text-black/70 leading-relaxed">
            <li>• Managed and optimized Shopify e-commerce operations.</li>
            <li>
              • Improved SEO score from 35 to 70 via on-page optimization.
            </li>
            <li>• Enhanced product image workflows reducing load times.</li>
            <li>
              • Customized Shopify themes to improve UX and conversion rates.
            </li>
          </ul>
        </motion.div>
      </div>
    </main>
  );
}
