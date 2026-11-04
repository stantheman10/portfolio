export type Project = {
  title: string;
  description: string;
  problem: string;
  solution: string;
  tech: string[];
  images?: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Futsal Booking SaaS",
    description:
      "A full-stack booking platform replacing manual WhatsApp-based court reservations.",
    problem:
      "Futsal courts relied on phone calls and manual tracking, leading to scheduling conflicts and poor user experience.",
    solution:
      "Built a scalable booking system with automated time-slot generation, admin dashboard, authentication system, and database-backed availability tracking.",
    tech: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Supabase"],
  },
  {
    title: "Pitch Managers Companion",
    description:
      "Mobile First Pitch Managers Companion app to help log key match details, statistics and realtime Updates used locally by the Reliance Development League in Goa",
    problem: `Football match administration often requires multiple people to coordinate information manually.

This can result in:

 Paper-based attendance sheets,
Manually recorded lineups,
Difficulty tracking match time,
Delayed recording of match events,
Communication gaps between organisers and pitch managers,
Risk of losing or incorrectly recording important information,
Large amounts of administrative paperwork`,
    solution: `The application provides a centralised digital match environment where authorised users can:

Manage player attendance,
Build and submit match lineups,
Start and manage match periods,
Record important match events,
Keep match information synchronised in real time,
Maintain a reliable digital record of the match`,
    tech: ["React Vite", "Supabase", "Realtime", "TailwindCSS"],
    images: [
      "/projects/pitch-companion-dashboard.png",
      "/projects/pitch-companion-matchday.png",
      "/projects/pitch-companion-matchpage.png",
      "/projects/pitch-companion-teamnplayers.png",
    ],
  },
  {
    title: "Inventory System For IronBunker Gym",
    description:
      "A minimal brand themed application for managing the gym's supplement inventory and Sales.",
    problem:
      "The gym's inventory management was manual and error-prone, leading to stockouts and overstock situations.",
    solution:
      "Designed a lightweight mobile-first inventory system with real-time tracking, sales reporting, and user-friendly interface.",
    tech: ["React Native", "Firebase", "TypeScript"],
    images: [
      "/projects/bunker-inventoy.jpg",
      "/projects/bunker-add.jpg",
      "/projects/bunker-sale.jpg",
      "/projects/bunker-revenue.jpg",
    ],
  },
  {
    title: "Movie Shelf",
    link: "https://movie-shelf-221r.onrender.com",
    description:
      "A movie discovery app with live streaming availability and a personal Watchlist and Watched library, deployed with Docker on Render.",
    problem:
      "Finding where a movie is streaming means checking several services one by one, and there is no simple place to keep track of what you want to watch and what you have already seen.",
    solution:
      "Built a server-rendered app that searches TMDB and shows streaming providers by region, with Google sign-in and a per-user library stored in Postgres. Includes retry handling for unreliable upstream API calls.",
    tech: [
      "Astro",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Better Auth",
      "Docker",
    ],
    images: [
      "/projects/movie-shelf1.png",
      "/projects/movie-shelf-watchlist.png",
      "/projects/movie-shelf-watched.png",
    ],
  },
];
