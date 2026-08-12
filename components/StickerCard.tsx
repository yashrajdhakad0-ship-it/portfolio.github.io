"use client";

import { motion } from "framer-motion";
import { clsx } from "clsx";

type StickerCardProps = {
  children: React.ReactNode;
  rotate?: number;
  tapeColor?: "lavender" | "mint" | "blush" | "sun";
  className?: string;
};

const tapeMap: Record<string, string> = {
  lavender: "bg-lavender-deep",
  mint: "bg-mint-deep",
  blush: "bg-blush-deep",
  sun: "bg-sun-deep",
};

export default function StickerCard({
  children,
  rotate = -2,
  tapeColor = "lavender",
  className,
}: StickerCardProps) {
  return (
    <motion.div
      initial={{ rotate, y: 0 }}
      whileHover={{ rotate: 0, y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 220, damping: 16 }}
      className={clsx(
        "relative rounded-2xl bg-paper p-6 shadow-[6px_8px_0_rgba(36,27,53,0.08)] border border-ink/5",
        className
      )}
    >
      <span
        aria-hidden
        className={clsx(
          "tape absolute -top-3 left-8 h-6 w-16 -rotate-6 rounded-sm opacity-90",
          tapeMap[tapeColor]
        )}
      />
      {children}
    </motion.div>
  );
}
