import type { ReactNode } from "react";

export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div>
      <h2 className="text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.04] font-medium tracking-[-.04em] text-balance">
        {title}
      </h2>
      {children && <p className="mt-4 max-w-[56ch] text-pretty text-soft">{children}</p>}
    </div>
  );
}
