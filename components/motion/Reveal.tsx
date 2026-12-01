"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type Direction = "up" | "left" | "right" | "none";

const offset = (dir: Direction, distance: number) => ({
  x: dir === "left" ? distance : dir === "right" ? -distance : 0,
  y: dir === "up" ? distance : 0,
});

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Seconds to wait once the element scrolls into view. */
  delay?: number;
  direction?: Direction;
  /** Travel distance in px. Kept small — this is a touch, not a show. */
  distance?: number;
  as?: "div" | "section" | "header" | "p" | "li";
}

/**
 * Fade + lift an element in the first time it scrolls into view.
 * Reduced-motion visitors get the content immediately, with no movement.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 24,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, ...offset(direction, distance) }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

const containerVariants = (stagger: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger } },
});

const itemVariants = (distance: number): Variants => ({
  hidden: { opacity: 0, y: distance, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
});

/** Wrap a grid; direct `RevealItem` children animate in one after another. */
export function RevealGroup({
  children,
  className,
  stagger = 0.09,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={containerVariants(reduce ? 0 : stagger)}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -40px 0px" }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  distance = 28,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} variants={reduce ? undefined : itemVariants(distance)}>
      {children}
    </motion.div>
  );
}
