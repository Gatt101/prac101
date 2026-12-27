"use client";

import { useState, type ReactNode } from "react";
import { Button } from "./button";

/** Heading plus moving rows, with one Pause button for all of them. */
export function MarqueeGroup({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const [paused, setPaused] = useState(false);

  return (
    <>
      <div className="container-page flex flex-wrap items-end justify-between gap-6">
        {heading}
        <Button onClick={() => setPaused(!paused)} className="motion-reduce:hidden">
          {paused ? "Play" : "Pause"}
        </Button>
      </div>
      <div
        data-paused={paused || undefined}
        className="mt-12 grid gap-3 mask-[linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] md:mt-16 md:gap-4"
      >
        {children}
      </div>
    </>
  );
}

/** One endless row. The items are rendered twice so the loop has no seam. */
export function MarqueeRow({ reverse, children }: { reverse?: boolean; children: ReactNode }) {
  return (
    <div className="marquee-row overflow-hidden motion-reduce:overflow-x-auto">
      <div className="marquee-track" data-reverse={reverse || undefined}>
        <ul className="flex min-w-screen shrink-0 justify-around">{children}</ul>
        <ul className="flex min-w-screen shrink-0 justify-around motion-reduce:hidden" aria-hidden="true">
          {children}
        </ul>
      </div>
    </div>
  );
}
