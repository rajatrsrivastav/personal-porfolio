"use client";
import * as m from "motion/react-m";
import { EASE, VIEWPORT } from "../../lib/motion";
export default function RuleDraw() {
  return (
    <m.span
      className="full-rule rule-draw"
      aria-hidden="true"
      initial={false}
      whileInView={{ scaleX: [0, 1] }}
      viewport={VIEWPORT}
      transition={{ duration: 0.8, ease: EASE }}
    />
  );
}
