"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";
import Blob from "./Blob";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-ink px-6 py-28 text-paper"
    >
      <Blob
        color="lavender"
        className="left-[-6%] top-[-10%] h-72 w-72 opacity-20"
      />
      <Blob
        color="blush"
        className="right-[-8%] bottom-[-10%] h-64 w-64 opacity-20"
        style={{ animationDelay: "-3s" }}
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="eyebrow text-paper/60">2006 — Say hi</p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading mt-2 text-4xl text-paper sm:text-6xl"
        >
          Let&apos;s build something.
        </motion.h2>
        <p className="mx-auto mt-6 max-w-md font-body text-paper/70">
          Open to internships, collabs, and anything that involves a good
          debugging session. Reach out whenever.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:yashrajdhakad0@gmail.com"
            data-cursor
            className="flex items-center gap-2 rounded-full bg-blush px-6 py-3 font-mono text-xs uppercase tracking-wider text-ink shadow-[4px_5px_0_rgba(255,255,255,0.15)] transition-transform hover:-translate-y-0.5"
          >
            <Mail size={14} /> yashrajdhakad0@gmail.com
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-paper/70">
          <span className="flex items-center gap-2">
            <Phone size={14} /> +91 8839945852
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={14} /> Pune, India
          </span>
          <a href="https://github.com/yashrajdhakad0-ship-it" target="_blank" data-cursor className="flex items-center gap-2 hover:text-paper">
            <Github size={14} /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/yashraj-dhakad-a1423b381/" target="_blank" data-cursor className="flex items-center gap-2 hover:text-paper">
            <Linkedin size={14} /> LinkedIn
          </a>
        </div>
      </div>

      
    </section>
  );
}
