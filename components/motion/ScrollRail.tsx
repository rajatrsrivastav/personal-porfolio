"use client";
import { useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
export default function ScrollRail() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.2,
  });
  return (
    <m.span aria-hidden="true" className="scroll-rail" style={{ scaleY }} />
  );
}
