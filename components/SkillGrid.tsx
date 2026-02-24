"use client";

import { motion } from "framer-motion";

type SkillGridProps = {
  skills: string[];
};

export default function SkillGrid({ skills }: SkillGridProps) {
  return (
    <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 max-w-4xl">
      {skills.map((skill, index) => (
        <motion.div
          key={skill}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
          viewport={{ once: true }}
          className="px-6 py-4 border border-black/10 rounded-2xl 
                     text-center text-sm font-medium 
                     bg-white hover:bg-black hover:text-white 
                     transition duration-300"
        >
          {skill}
        </motion.div>
      ))}
    </div>
  );
}
