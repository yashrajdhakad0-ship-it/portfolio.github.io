"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "GitHub Developer Explorer",
    href: "https://yashrajdhakad0-ship-it.github.io/GitHub-Developer-Explorer/",
    stack: ["HTML", "CSS", "Advanced JS"],
    body: "An admin-style web tool that fetches and displays real-time GitHub profile metrics — built to poke at public APIs and render data that actually updates.",
    color: "bg-mint",
  },
  {
    title: "Expense Tracker",
    href: "https://yashrajdhakad0-ship-it.github.io/Exp_Tracker/",
    stack: ["Advanced JS", "LocalStorage"],
    body: "A small web app for tracking personal expenses, using LocalStorage so your data persists between visits without a backend.",
    color: "bg-blush",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <p className="eyebrow text-inkfade">03 — Projects</p>
        <h2 className="section-heading mt-2 text-4xl text-ink sm:text-5xl">
          My Project.
        </h2>

        <div className="mt-12 flex flex-col gap-6">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href={p.href}
              data-cursor
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ x: 6 }}
              className="group relative flex flex-col justify-between gap-4 overflow-hidden rounded-3xl border border-ink/10 bg-paper p-8 shadow-[6px_8px_0_rgba(36,27,53,0.06)] sm:flex-row sm:items-center"
            >
              <span
                aria-hidden
                className={`absolute -right-10 -top-10 h-32 w-32 rounded-full ${p.color} opacity-60 blur-2xl transition-transform duration-500 group-hover:scale-125`}
              />
              <div className="relative z-10">
                <h3 className="font-display text-2xl italic text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 max-w-lg font-body text-sm text-inkfade">
                  {p.body}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-lavender-pale px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <span className="relative z-10 flex shrink-0 items-center gap-1 self-start rounded-full border-2 border-ink px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink transition-colors group-hover:bg-ink group-hover:text-paper sm:self-center">
                View
                <ArrowUpRight size={14} />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
