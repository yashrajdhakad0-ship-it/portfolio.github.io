"use client";

import { motion } from "framer-motion";
import StickerCard from "./StickerCard";

const stats = [
  { label: "Class 10th", value: "89.6%", color: "mint" as const },
  { label: "Class 12th", value: "84.6%", color: "blush" as const },
  { label: "1st Sem SGPA", value: "8.34", color: "sun" as const },
];

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow text-inkfade"
        >
          01 — About
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="section-heading mt-2 text-4xl text-ink sm:text-5xl"
        >
          Still early, already curious.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-6 max-w-2xl font-body text-inkfade"
        >
          I&apos;m a second-year B.Tech Computer Science student at{" "}
          <span className="text-ink">Medhavi Skills University (PW IOI, Pune)</span>.
          Most days that means untangling a DSA problem in C++, wiring up a
          frontend in vanilla JS, or helping run the next Tech Club event.
          I like the parts of programming that are basically puzzles, and I&apos;m
          trying to get comfortable being a beginner at new tools in public —
          Next.js included.
        </motion.p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <StickerCard
                rotate={i % 2 === 0 ? -3 : 3}
                tapeColor={s.color}
                className="text-center"
              >
                <p className="font-display text-4xl italic text-ink">
                  {s.value}
                </p>
                <p className="eyebrow mt-2 text-inkfade">{s.label}</p>
              </StickerCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
