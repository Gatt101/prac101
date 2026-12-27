"use client";

import type { ComponentProps, PointerEvent } from "react";
import { cn } from "@/lib/utils";

/**
 * Card that leans towards the mouse. This only records where the pointer is; globals.css decides
 * whether to use it, so touch screens and reduced motion never tilt.
 */
export function TiltCard({
  damping = 40,
  className,
  children,
  ...props
}: { damping?: number } & ComponentProps<"article">) {
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const card = event.currentTarget.firstElementChild as HTMLElement;
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    card.toggleAttribute("data-tilting", true);
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
    card.style.setProperty("--ry", `${(x - box.width / 2) / damping}deg`);
    card.style.setProperty("--rx", `${(box.height / 2 - y) / damping}deg`);
  };

  return (
    <div
      className="h-full perspective-[1200px]"
      onPointerMove={move}
      onPointerLeave={(event) => event.currentTarget.firstElementChild?.removeAttribute("data-tilting")}
    >
      <article
        className={cn("tilt-card flex flex-col rounded-[20px] border border-line bg-raised p-3", className)}
        {...props}
      >
        {children}
      </article>
    </div>
  );
}
