"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, ReactNode } from "react";

type Variant =
  | "fadeUp"
  | "fadeDown"
  | "fadeLeft"
  | "fadeRight"
  | "scaleUp"
  | "rotateUp"
  | "blurUp";

interface ScrollRevealProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  once?: boolean;
}

const VARIANTS: Record<
  Variant,
  {
    y: number[];
    x: number[];
    scale: number[];
    rotate: number[];
  }
> = {
  fadeUp: { y: [100, 0, 0, -60], x: [0, 0, 0, 0], scale: [1, 1, 1, 1], rotate: [0, 0, 0, 0] },
  fadeDown: { y: [-100, 0, 0, 60], x: [0, 0, 0, 0], scale: [1, 1, 1, 1], rotate: [0, 0, 0, 0] },
  fadeLeft: { y: [0, 0, 0, 0], x: [-120, 0, 0, 60], scale: [1, 1, 1, 1], rotate: [0, 0, 0, 0] },
  fadeRight: { y: [0, 0, 0, 0], x: [120, 0, 0, -60], scale: [1, 1, 1, 1], rotate: [0, 0, 0, 0] },
  scaleUp: { y: [60, 0, 0, -40], x: [0, 0, 0, 0], scale: [0.85, 1, 1, 0.9], rotate: [0, 0, 0, 0] },
  rotateUp: { y: [80, 0, 0, -50], x: [0, 0, 0, 0], scale: [0.95, 1, 1, 0.97], rotate: [6, 0, 0, -3] },
  blurUp: { y: [50, 0, 0, -30], x: [0, 0, 0, 0], scale: [0.97, 1, 1, 0.98], rotate: [0, 0, 0, 0] },
};

const RANGE = [0, 0.2, 0.8, 1];
const OPACITY_RANGE = [0, 1, 1, 0];
const SPRING = { stiffness: 80, damping: 25, restDelta: 0.001 };

export default function ScrollReveal({
  children,
  variant = "fadeUp",
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const v = VARIANTS[variant];

  const rawOpacity = useTransform(scrollYProgress, RANGE, OPACITY_RANGE);
  const rawY = useTransform(scrollYProgress, RANGE, v.y);
  const rawX = useTransform(scrollYProgress, RANGE, v.x);
  const rawScale = useTransform(scrollYProgress, RANGE, v.scale);
  const rawRotate = useTransform(scrollYProgress, RANGE, v.rotate);

  const opacity = useSpring(rawOpacity, SPRING);
  const y = useSpring(rawY, SPRING);
  const x = useSpring(rawX, SPRING);
  const scale = useSpring(rawScale, SPRING);
  const rotate = useSpring(rawRotate, SPRING);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, x, scale, rotate }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Parallax wrapper for decorative / background elements ── */
export function Parallax({
  children,
  speed = 0.5,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [120 * speed, -120 * speed]);
  const smoothY = useSpring(y, { stiffness: 60, damping: 20 });

  return (
    <motion.div ref={ref} style={{ y: smoothY }} className={className}>
      {children}
    </motion.div>
  );
}

/* ── Staggered children reveal ── */
export function StaggerReveal({
  children,
  className = "",
  staggerDelay = 0.08,
}: {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const smoothOpacity = useSpring(opacity, SPRING);

  return (
    <motion.div
      ref={ref}
      style={{ opacity: smoothOpacity }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
