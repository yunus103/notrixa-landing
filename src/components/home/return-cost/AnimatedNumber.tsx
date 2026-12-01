"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useMotionValue, useReducedMotion } from "framer-motion";
import { withUnit } from "./format";

interface AnimatedNumberProps {
  value: number;
  unit?: string;
  className?: string;
}

// Writes the tweened text straight to the DOM so a slider drag does not re-render
// on every animation frame. React only renders the first value; afterwards the
// effect owns the text (otherwise React would flash the final value for a frame).
// Hidden from assistive tech: the calculator announces settled values separately.
export function AnimatedNumber({ value, unit, className }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(value);
  const reduceMotion = useReducedMotion();
  const [initialText] = useState(() => withUnit(value, unit));

  useEffect(() => {
    const write = (v: number) => {
      if (ref.current) ref.current.textContent = withUnit(v, unit);
    };
    if (reduceMotion) {
      motionValue.jump(value);
      write(value);
      return;
    }
    const unsubscribe = motionValue.on("change", write);
    const controls = animate(motionValue, value, { duration: 0.45, ease: [0.2, 0.7, 0.2, 1] });
    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [value, unit, motionValue, reduceMotion]);

  return (
    <span ref={ref} aria-hidden="true" className={className}>
      {initialText}
    </span>
  );
}
