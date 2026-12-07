import type { ReactNode } from "react";
import type { HTMLMotionProps } from "motion/react";
interface SlideEffectProps {
  children: ReactNode;
  direction?: "top" | "bottom" | "left" | "right";
  delay?: number;
  duration?: number;
  ease?:
    | [number, number, number, number]
    | "easeIn"
    | "easeOut"
    | "easeInOut"
    | "linear";
  isSpring?: boolean;
}
export default function SlideEffect({
  children,
  className,
}: HTMLMotionProps<"div"> & SlideEffectProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}