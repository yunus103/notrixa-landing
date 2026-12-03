"use client";

import { MotionConfig } from "framer-motion";

// Makes every framer-motion animation honor the OS "reduce motion" setting.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
