"use client";

import { motion } from "framer-motion";

const groups = [
  {
    label: "Languages",
    color: "bg-mint",
    items: ["C", "C++", "Java"],
  },
  {
    label: "Core CS",
    color: "bg-blush",
    items: ["Data Structures & Algorithms", "OOP"],
  },
  {
    label: "Frontend & Design",
    color: "bg-sun",
    items: ["HTML", "CSS", "Advanced JavaScript", "Figma (basics)"],
  },
  {
    label: "Tools",
    color: "bg-lavender",
    items: ["VS Code", "IntelliJ IDEA"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative bg-mint-pale/40 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <p className="eyebrow text-inkfade">04 — Skills</p>
        <h2 className="section-heading mt-2 text-4xl text-ink sm:text-5xl">
          My toolbox.
        </h2>

        <div className="mt-12 space-y-10">
          {groups.map((g, gi) => (
            <div key={g.label}>
              <p className="eyebrow mb-4 text-inkfade">{g.label}</p>
              <div className="flex flex-wrap gap-3">
                {g.items.map((item, i) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.7, rotate: -4 }}
                    whileInView={{
                      opacity: 1,
                      scale: 1,
                      rotate: i % 2 === 0 ? -3 : 3,
                    }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.05 + i * 0.05 }}
                    whileHover={{ rotate: 0, scale: 1.06 }}
                    className={`rounded-full ${g.color} px-4 py-2 font-mono text-xs font-medium text-ink shadow-[3px_4px_0_rgba(36,27,53,0.1)]`}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-2">
          {["Hardworking & smart", "Punctual", "Good communication", "Technical problem-solving"].map(
            (t) => (
              <span
                key={t}
                className="rounded-full border border-ink/15 bg-paper px-3 py-1.5 font-mono text-[11px] text-inkfade"
              >
                {t}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
