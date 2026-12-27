"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { ButtonLink } from "@/components/ui/button";
import { GITHUB, socials } from "@/lib/site";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#tools", label: "Toolbox" },
  { href: "/#experience", label: "Experience" },
  { href: "/projects", label: "All projects" },
  { href: GITHUB, label: "GitHub" },
];

/** The link for what is on screen: the current page, or on the home page the section being read. */
function useCurrentHref() {
  const pathname = usePathname();
  const [section, setSection] = useState("");

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = document.querySelectorAll("main > section[id]");
    const update = () => {
      const line = innerHeight * 0.4;
      const passed = Array.from(sections).filter((el) => el.getBoundingClientRect().top <= line);
      setSection(passed.length ? `/#${passed[passed.length - 1].id}` : "");
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [pathname]);

  return pathname === "/" ? section : pathname;
}

export default function Header() {
  const current = useCurrentHref();
  const menuRef = useRef<HTMLDivElement>(null);
  const closeMenu = () => menuRef.current?.hidePopover();
  const ariaCurrent = (href: string) => (href !== current ? undefined : href.includes("#") ? "location" : "page");

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-20">
      <div className="container-page pointer-events-auto flex min-h-14 items-center gap-2 rounded-[14px] border border-line-strong bg-raised/82 py-1.5 pr-1.5 pl-4 backdrop-blur-[14px] md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-self-start text-lg font-semibold tracking-[-.02em] whitespace-nowrap max-md:mr-auto"
        >
          Gaurav Patil
        </Link>

        <nav aria-label="Main" className="max-md:hidden">
          <ul className="flex gap-0.5">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  aria-current={ariaCurrent(href)}
                  className="inline-flex min-h-11 items-center rounded-lg px-2.5 text-xs font-medium whitespace-nowrap text-soft transition-colors hover:bg-white/6 hover:text-ink aria-[current]:bg-white/8 aria-[current]:text-ink lg:min-h-10 lg:px-3.5"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink
          variant="solid"
          href="/#contact"
          aria-current={ariaCurrent("/#contact")}
          className="justify-self-end rounded-lg px-4"
        >
          Contact
        </ButtonLink>

        {/* Native popover: Escape, tapping outside and aria-expanded come with it */}
        <button
          type="button"
          popoverTarget="menu"
          aria-label="Menu"
          className="group grid size-11 shrink-0 place-items-center rounded-lg border border-line-strong md:hidden"
        >
          <span aria-hidden="true" className="relative h-2 w-4">
            <span className="absolute inset-x-0 top-0 h-[1.5px] rounded-full bg-ink transition-transform duration-200 ease-out group-has-[+:popover-open]:translate-y-[3.25px] group-has-[+:popover-open]:rotate-45" />
            <span className="absolute inset-x-0 bottom-0 h-[1.5px] rounded-full bg-ink transition-transform duration-200 ease-out group-has-[+:popover-open]:-translate-y-[3.25px] group-has-[+:popover-open]:-rotate-45" />
          </span>
        </button>
        <div
          ref={menuRef}
          id="menu"
          popover="auto"
          className="inset-x-5 top-20 bottom-auto m-0 max-h-[calc(100dvh-6rem)] w-auto overflow-auto rounded-[14px] border border-line-strong bg-raised p-2 text-ink shadow-[0_32px_80px_rgb(0_0_0/.6)] transition-[opacity,translate] duration-200 ease-out md:hidden starting:open:-translate-y-2 starting:open:opacity-0"
        >
          <nav aria-label="Menu">
            <ul>
              {links.filter(({ href }) => href !== GITHUB).map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={closeMenu}
                    aria-current={ariaCurrent(href)}
                    className="flex min-h-13 items-center rounded-xl px-4 text-xl font-medium tracking-[-.02em] text-soft aria-[current]:bg-white/8 aria-[current]:text-ink"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="mt-3 flex justify-around border-t border-line pt-2">
            {socials.map(({ name, href, icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener"
                  aria-label={name}
                  className="grid size-11 place-items-center rounded-xl"
                >
                  <BrandIcon icon={icon} className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
