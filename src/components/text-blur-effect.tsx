
"use client";

import { useReducedMotion } from "motion/react";
import * as motion from "motion/react-m";

type TextBlurEffectProps = {
  children: string;
  className?: string;
};

export default function TextBlurEffect({
  children,
  className,
}: TextBlurEffectProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.span
      className={className}
      initial={
        reduceMotion
          ? false
          : {
              filter: "blur(8px)",
              opacity: 0.65,
            }
      }
      animate={{
        filter: "blur(0px)",
        opacity: 1,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.65,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.span>
  );
}
