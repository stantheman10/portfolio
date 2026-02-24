"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type ProjectSectionProps = {
  title: string;
  description: string;
  image?: string;
  problem: string;
  solution: string;
  tech: string[];
  link?: string;
};

export default function ProjectSection({
  title,
  description,
  image,
  problem,
  solution,
  tech,
  link,
}: ProjectSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="py-24 border-t border-black/10"
    >
      <div className="max-w-5xl">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
          {title}
        </h2>

        <p className="mt-6 text-lg text-black/60 max-w-3xl">{description}</p>

        {image && (
          <div className="mt-16">
            <Image
              src={image}
              alt={title}
              width={1200}
              height={700}
              className="rounded-3xl border border-black/10"
            />
          </div>
        )}

        <div className="mt-10 space-y-6 max-w-3xl text-black/70 leading-relaxed">
          <p>
            <span className="font-medium text-black">Problem:</span> {problem}
          </p>

          <p>
            <span className="font-medium text-black">Solution:</span> {solution}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          {tech.map((item) => (
            <span
              key={item}
              className="px-4 py-2 border border-black/10 rounded-full text-sm text-black/70"
            >
              {item}
            </span>
          ))}
        </div>

        {link && (
          <div className="mt-10">
            <a
              href={link}
              className="px-6 py-3 bg-black text-white rounded-full text-sm font-medium hover:opacity-80 transition"
            >
              View Project
            </a>
          </div>
        )}
      </div>
    </motion.section>
  );
}
