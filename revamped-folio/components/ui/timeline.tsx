"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Vertical rail whose beam follows the scroll position.
 * Any descendant with `data-mark` gets `data-on` once the beam has passed it.
 */
export function Timeline({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const beam = beamRef.current;
    if (!root || !beam) return;
    const marks = root.querySelectorAll("[data-mark]");

    const update = () => {
      const line = innerHeight * 0.55;
      const box = root.getBoundingClientRect();
      const tops = Array.from(marks, (mark) => mark.getBoundingClientRect().top);
      beam.style.height = `${Math.max(0, Math.min(box.height - 10, line - box.top - 10))}px`;
      marks.forEach((mark, i) => mark.toggleAttribute("data-on", tops[i] < line));
    };

    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative mt-12 md:mt-16">
      <div aria-hidden="true" className="absolute top-2.5 bottom-0 left-[7px] w-0.5 bg-line md:left-[15px]">
        <div ref={beamRef} className="timeline-beam" />
      </div>
      <ol>{children}</ol>
    </div>
  );
}
