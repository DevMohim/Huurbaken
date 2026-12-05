"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

/**
 * Restrained scroll reveal: content fades and lifts into place the first
 * time it enters the viewport (orientation, not decoration). Reduced
 * motion is handled globally by MotionConfig.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
