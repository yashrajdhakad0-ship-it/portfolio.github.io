"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isDown, setIsDown] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 22, stiffness: 300, mass: 0.4 });
  const springY = useSpring(y, { damping: 22, stiffness: 300, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine){cursor:none}");
    if (!mq.matches) return;
    setVisible(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX - 16);
      y.set(e.clientY - 16);
      const target = e.target as HTMLElement;
      setIsHovering(!!target.closest("a, button, [data-cursor]"));
    };
    const down = () => setIsDown(true);
    const up = () => setIsDown(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [x, y]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[70] rounded-full mix-blend-multiply"
      style={{
        x: springX,
        y: springY,
        width: 32,
        height: 32,
        backgroundColor: isHovering ? "#FF4D7D" : "#D9C9F0",
      }}
      animate={{
        scale: isDown ? 0.7 : isHovering ? 1.8 : 1,
        opacity: isHovering ? 0.55 : 0.7,
      }}
      transition={{ type: "spring", damping: 18, stiffness: 260 }}
    />
  );
}
