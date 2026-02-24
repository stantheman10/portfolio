"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Experience", href: "/experience" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-8 px-8 py-3 
        bg-white/70 backdrop-blur-md 
        border border-black/10 
        rounded-full">

        {links.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className={`text-sm font-medium transition-colors duration-300
              ${
                pathname === link.href
                  ? "text-black"
                  : "text-black/50 hover:text-black"
              }`}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
