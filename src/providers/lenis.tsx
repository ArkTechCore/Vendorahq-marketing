"use client";
import type { ReactNode } from "react";
import { LazyMotion, domAnimation } from "motion/react";
export default function LenisProvider({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <LazyMotion features={domAnimation}>
      {children}
    </LazyMotion>
  );
}