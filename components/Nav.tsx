"use client";

import { motion } from "framer-motion";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Say hi" },
];

export default function Nav() {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-1/2 z-50 w-[94%] max-w-3xl -translate-x-1/2"
    >
      <nav className="flex items-center justify-between rounded-full border border-ink/10 bg-paper/80 px-5 py-2.5 shadow-[4px_6px_0_rgba(36,27,53,0.06)] backdrop-blur">
        <a
          href="#top"
          data-cursor
          className="font-display italic text-lg font-semibold text-ink"
        >
          YD.
        </a>
        <ul className="hidden gap-1 sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                data-cursor
                className="rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-inkfade transition-colors hover:bg-lavender-pale hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          data-cursor
          className="sm:hidden rounded-full bg-ink px-3 py-1.5 font-mono text-xs text-paper"
        >
          Hi
        </a>
      </nav>
    </motion.header>
  );
}
