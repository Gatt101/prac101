import Image from "next/image";
import type { Icon } from "@/lib/site";

/** Decorative logo: always shown next to the name it belongs to. */
export function BrandIcon({ icon: Icon, color, className }: { icon: Icon; color?: string; className?: string }) {
  return typeof Icon === "string" ? (
    <Image src={Icon} alt="" width={26} height={26} loading="eager" className={className} />
  ) : (
    <Icon aria-hidden="true" color={color} className={className} />
  );
}
