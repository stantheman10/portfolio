"use client";

import ProjectSection from "@/components/ProjectSection";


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

        <ProjectSection
          title="Futsal Booking SaaS"
          description="A full-stack booking platform replacing manual WhatsApp-based court reservations."
          problem="Futsal courts relied on phone calls and manual tracking, leading to scheduling conflicts and poor user experience."
          solution="Built a scalable booking system with automated time-slot generation, admin dashboard, authentication system, and database-backed availability tracking."
          tech={[
            "Next.js",
            "NestJS",
            "PostgreSQL",
            "Prisma",
            "Supabase",
          ]}
        />

        <ProjectSection
          title="Inventory System For IronBunker Gym"
          description="A minimal brand themed application for managing the gym's supplement inventory and Sales."
          problem="The gym's inventory management was manual and error-prone, leading to stockouts and overstock situations."
          solution="Designed a lightweight mobile-first inventory system with real-time tracking, sales reporting, and user-friendly interface."
          tech={[
            "React Native",
            "Firebase",
            "TypeScript",
          ]}
          image="/projects/IronBunkerApp.jpg"
        />

      </div>

    </main>
  );
}
