"use client";

import { motion } from "framer-motion";
import StickerCard from "./StickerCard";

const certs = [
  {
    title: "IBM SkillsBuild — Web Development",
    date: "Feb 2026",
    tape: "mint" as const,
    rot: -3,
  },
  {
    title: "Microsoft x Reliance AI Masterclass",
    date: "AI",
    tape: "blush" as const,
    rot: 3,
  },
];

export default function Certifications() {
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <p className="eyebrow text-inkfade">05 — Certifications</p>
        <h2 className="section-heading mt-2 text-4xl text-ink sm:text-5xl">
          A couple more badges.
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {certs.map((c, i) => (
            <a key={c.title} href="">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <StickerCard rotate={c.rot} tapeColor={c.tape}>
                  <p className="eyebrow text-inkfade">{c.date}</p>
                  <h3 className="mt-2 font-display text-lg italic text-ink">
                    {c.title}
                  </h3>
                </StickerCard>
              </motion.div>
            </a>
          ))}
        </div>

        <div className="mt-10 flex gap-3 font-mono text-xs uppercase tracking-wider text-inkfade">
          <span>Languages —</span>
          <span className="text-ink">English (Intermediate)</span>
          <span>·</span>
          <span className="text-ink">Hindi (Advanced)</span>
        </div>
      </div>
    </section>
  );
}
