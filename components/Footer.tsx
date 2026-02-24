import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 mt-32">
      <div className="px-8 md:px-20 py-16 flex flex-col md:flex-row justify-between gap-10">

        {/* Left Side */}
        <div>
          <h3 className="text-lg font-semibold tracking-tight">
            Stanric Cardozo
          </h3>
          <p className="text-black/60 mt-2 text-sm">
            Full-Stack Developer building scalable SaaS systems.
          </p>
        </div>

        {/* Right Side Links */}
        <div className="flex flex-col md:items-end gap-4 text-sm text-black/60">
          <Link href="/" className="hover:text-black transition">
            Home
          </Link>
          <Link href="/about" className="hover:text-black transition">
            About
          </Link>
          <Link href="/projects" className="hover:text-black transition">
            Projects
          </Link>
          <Link href="/experience" className="hover:text-black transition">
            Experience
          </Link>
          <Link href="/contact" className="hover:text-black transition">
            Contact
          </Link>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="px-8 md:px-20 pb-8 text-xs text-black/40">
        © {new Date().getFullYear()} Stanric Cardozo. All rights reserved.
      </div>
    </footer>
  );
}
