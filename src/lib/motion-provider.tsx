"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

/**
 * App-wide motion settings: `reducedMotion="user"` makes every motion
 * component respect the OS-level prefers-reduced-motion preference
 * (transform animations are dropped, simple fades remain).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
