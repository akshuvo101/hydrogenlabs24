"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type ProjectRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export default function ProjectReveal({
  children,
  className,
  delay = 0,
}: ProjectRevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : delay }}
      viewport={{ once: true, amount: 0.12 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
