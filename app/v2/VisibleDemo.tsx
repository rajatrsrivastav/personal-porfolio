"use client";
import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
export default function VisibleDemo({
  kind,
  children,
}: {
  kind: "Terminal" | "Pipeline";
  children: ReactNode;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [Component, setComponent] = useState<ComponentType | null>(null);
  useEffect(() => {
    let active = true;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        import("./InteractiveDemos").then((module) => {
          if (active) setComponent(() => module[kind]);
        });
      },
      { rootMargin: "160px" },
    );
    if (container.current) observer.observe(container.current);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [kind]);
  return <div ref={container}>{Component ? <Component /> : children}</div>;
}
