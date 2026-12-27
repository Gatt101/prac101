import { BrandIcon } from "@/components/ui/brand-icon";
import { LightField } from "@/components/ui/light-field";
import { socials } from "@/lib/site";
import { ContactForm } from "./contact-form";
import { SectionHeading } from "./section-heading";

const pane = "rounded-[20px] border border-white/14 bg-[#09090b]/92 backdrop-blur-xl";

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-0 relative isolate overflow-hidden py-24 md:-scroll-mt-4 md:py-36">
      {/* Fully warm: the page is now waiting on the visitor */}
      <LightField heat={1} className="inset-0 -z-10 size-full mask-[linear-gradient(transparent_14%,#000_62%)]" />
      <div className="container-page">
        <SectionHeading title="Your turn to approve something">
          <span className="text-[#cfcfce]">I’m open to new roles, freelance builds and good problems.</span>
        </SectionHeading>
        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className={`${pane} p-5 lg:p-7`}>
            <ContactForm />
          </div>
          <ul className={`${pane} grid divide-y divide-line px-5 py-1 lg:px-7 lg:py-2`}>
            {socials.map(({ name, handle, href, icon }) => (
              <li key={name} className="grid">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener"
                  className="group flex min-h-18 items-center gap-4 text-lg font-medium"
                >
                  <BrandIcon icon={icon} className="size-[22px] shrink-0" />
                  {name}
                  <span className="ml-auto min-w-0 truncate text-sm font-normal text-mute transition-colors group-hover:text-human">
                    {handle}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
