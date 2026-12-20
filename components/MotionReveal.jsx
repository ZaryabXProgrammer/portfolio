"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const EXPO_OUT = [0.16, 1, 0.3, 1];

export function MotionReveal({
  children,
  delay = 0,
  offset = 18,
  className = "",
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const parallaxY = useSpring(rawY, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  return (
    <div ref={ref} className="relative">
      <motion.div
        style={{ y: parallaxY }}
        initial={{
          opacity: 0,
          scale: 0.985,
          filter: "blur(6px)",
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
        }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.72, delay, ease: EXPO_OUT }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function MotionEntrance({ children, delay = 0.12, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.98, filter: "blur(5px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.75, delay, ease: EXPO_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxBackdrop({ children, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.12]);

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      <motion.div style={{ y, scale }} className="absolute inset-0">
        {children}
      </motion.div>
    </div>
  );
}
