"use client";

import { motion } from "framer-motion";
import StickerCard from "./StickerCard";

const events = [
  {
    title: "RIFT 2026",
    tape: "lavender" as const,
    rot: -3,
    body: "Managed the registration desk and resolved general technical and event-related issues for participants on the ground.",
  },
  {
    title: "Coding Dojo",
    tag: "June 2026",
    tape: "mint" as const,
    rot: 2,
    body: "Coordinated live team scoring operations and gave real-time technical support to contestants during the competition.",
  },
  {
    title: "Flag Hunt",
    tape: "blush" as const,
    rot: -2,
    body: "Ran the technical setup and operations behind a campus-wide treasure hunt.",
  },
  {
    title: "Figma Workshop",
    tape: "sun" as const,
    rot: 3,
    body: "Coordinated logistics and technical setup for a digital product UI/UX design workshop.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative bg-lavender-pale/50 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <p className="eyebrow text-inkfade">02 — Experience</p>
        <h2 className="section-heading mt-2 text-4xl text-ink sm:text-5xl">
          Tech Club, core member.
        </h2>
        <p className="mt-6 max-w-2xl font-body text-inkfade">
          Part of the organizing committee — mostly the person you&apos;d find
          fixing a laptop five minutes before an event starts.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {events.map((e, i) => (
            <motion.div
              key={e.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <StickerCard rotate={e.rot} tapeColor={e.tape}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl italic text-ink">
                    {e.title}
                  </h3>
                  {e.tag && (
                    <span className="eyebrow shrink-0 text-inkfade">
                      {e.tag}
                    </span>
                  )}
                </div>
                <p className="mt-3 font-body text-sm text-inkfade">{e.body}</p>
              </StickerCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
