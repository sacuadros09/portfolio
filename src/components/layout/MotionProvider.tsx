"use client";

import { LazyMotion, MotionConfig } from "motion/react";

// Animation features load after the page, keeping the initial bundle small.
const loadFeatures = () => import("./motion-features").then((module) => module.default);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {/* Honours the reduced motion preference for every transform. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
