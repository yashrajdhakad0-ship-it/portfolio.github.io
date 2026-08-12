"use client";

import { motion } from "framer-motion";
import Blob from "./Blob";

const stickers = [
  { label: "2nd-year CSE", rot: -8, top: "18%", left: "6%", color: "bg-mint" },
  { label: "Pune, IN", rot: 6, top: "10%", left: "78%", color: "bg-blush" },
  { label: "<> code enjoyer", rot: -4, top: "72%", left: "80%", color: "bg-sun" },
  { label: "SGPA 8.34", rot: 5, top: "78%", left: "10%", color: "bg-lavender" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-24"
    >
      <Blob
        color="lavender"
        className="left-[-8%] top-[8%] h-72 w-72 sm:h-96 sm:w-96"
      />
      <Blob
        color="mint"
        className="right-[-10%] bottom-[6%] h-64 w-64 sm:h-80 sm:w-80"
        style={{ animationDelay: "-4s" }}
      />

      {stickers.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, scale: 0.5, rotate: s.rot }}
          animate={{ opacity: 1, scale: 1, rotate: s.rot }}
          transition={{ delay: 0.6 + i * 0.12, type: "spring", stiffness: 180, damping: 14 }}
          style={{ top: s.top, left: s.left, ["--r" as string]: `${s.rot}deg` }}
          className={`animate-float absolute z-10 hidden rounded-full ${s.color} px-4 py-1.5 font-mono text-[11px] font-medium text-ink shadow-[3px_4px_0_rgba(36,27,53,0.12)] sm:block`}
        >
          {s.label}
        </motion.div>
      ))}

      <div className="relative z-20 mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="eyebrow mb-4 text-inkfade"
        >
          Hi, I&apos;m
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
          className="section-heading text-[15vw] leading-[0.95] text-ink sm:text-[6.5rem]"
        >
          Yashraj
          <br />
          Dhakad
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mx-auto mt-6 max-w-md font-body text-base text-inkfade sm:text-lg"
        >
          A B.Tech CSE student who likes turning small ideas into working web
          things — currently deep in DSA, frontend, and the occasional
          treasure hunt for a Tech Club.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            data-cursor
            className="rounded-full bg-ink px-6 py-3 font-mono text-xs uppercase tracking-wider text-paper shadow-[4px_5px_0_rgba(36,27,53,0.18)] transition-transform hover:-translate-y-0.5"
          >
            See my work
          </a>
          <a
            href="#contact"
            data-cursor
            className="rounded-full border-2 border-ink px-6 py-3 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:bg-blush-pale"
          >
            Say hi
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 z-20 font-mono text-[11px] uppercase tracking-widest text-inkfade"
      >
        scroll ↓
      </motion.div>
    </section>
  );
}
