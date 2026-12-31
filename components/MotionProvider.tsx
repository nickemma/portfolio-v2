"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Turns movement off for visitors whose device asks for reduced motion. */
export default function MotionProvider({ children }: { children: ReactNode }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
