import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-transparent px-4.5 text-sm font-[550] whitespace-nowrap transition-[background-color,border-color,scale] duration-150 ease-out active:scale-[.98] [&_svg]:size-4 [&_svg]:shrink-0";

const variants = {
  solid: "bg-ink text-[#0a0a0b] hover:bg-white",
  line: "border-line bg-white/[.045] hover:border-line-strong hover:bg-white/9",
  approve: "bg-human text-[#241000] hover:bg-[#ffb074]",
};

type Variant = { variant?: keyof typeof variants };

export function Button({ variant = "line", className, ...props }: Variant & ComponentProps<"button">) {
  return <button type="button" className={cn(base, variants[variant], className)} {...props} />;
}

/** Links that leave the site open in a new tab. */
export function ButtonLink({ variant = "line", className, href, ...props }: Variant & ComponentProps<"a"> & { href: string }) {
  const classes = cn(base, variants[variant], className);
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener" className={classes} {...props} />
  ) : (
    <Link href={href} className={classes} {...props} />
  );
}
