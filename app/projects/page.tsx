"use client";

import ProjectSection from "@/components/ProjectSection";
import { projects } from "@/lib/projects";

export default function Projects() {
  return (
    <main className="min-h-screen px-8 md:px-20 pt-40 pb-32">
      {/* Header */}
      <h1 className="text-4xl md:text-7xl font-semibold tracking-tight leading-[1.1] max-w-4xl">
        Selected Projects.
        <br />
        Built with scalability in mind.
      </h1>

      <div className="mt-24">
        {projects.map((project) => (
          <ProjectSection key={project.title} {...project} />
        ))}
      </div>
    </main>
  );
}
