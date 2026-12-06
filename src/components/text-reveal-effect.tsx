
"use client";

import { useReducedMotion } from "motion/react";
import * as motion from "motion/react-m";

type TextRevealEffectProps = {
  children: string;
  className?: string;
};

export default function TextRevealEffect({
  children,
  className,
}: TextRevealEffectProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.span
      className={className}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0.65,
            }
      }
      whileInView={{
        opacity: 1,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        ease: "easeOut",
      }}
      viewport={{
        once: true,
      }}
    >
      {children}
    </motion.span>
  );
}
