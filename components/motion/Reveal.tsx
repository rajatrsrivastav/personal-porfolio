"use client";
import {
  LazyMotion,
  MotionConfig,
  useInView,
} from "motion/react";
import * as m from "motion/react-m";
import { useRef, type ReactNode } from "react";
import { EASE, VIEWPORT } from "../../lib/motion";

const loadFeatures = () => import("./features").then(({ default: features }) => features);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures}>{children}</LazyMotion>
    </MotionConfig>
  );
}

export default function Reveal({
  children,
  order = 0,
}: {
  children: ReactNode;
  order?: number;
}) {
  const row = useRef<HTMLDivElement>(null);
  const visible = useInView(row, VIEWPORT);
  return (
    <m.div
      ref={row}
      className="reveal"
      initial={false}
      animate={visible ? { opacity: [0.35, 1], y: [16, 0] } : undefined}
      transition={{
        duration: 0.5,
        ease: EASE,
        delay: Math.min(order, 7) * 0.06,
      }}
    >
      {children}
    </m.div>
  );
}
