"use client";

import { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

type Props = { children: ReactNode };

export function MotionProvider({ children }: Props) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.2, ease: "easeOut" }}>
      {children}
    </MotionConfig>
  );
}


