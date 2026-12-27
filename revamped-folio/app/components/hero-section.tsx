"use client";

import { useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { ButtonLink } from "@/components/ui/button";
import { LightField } from "@/components/ui/light-field";
import { GITHUB } from "@/lib/site";
import { AgentRun } from "./agent-run";

export default function HeroSection() {
  const [waiting, setWaiting] = useState(false);

  return (
    <section aria-label="Introduction" className="relative isolate pt-28 pb-20 lg:grid lg:min-h-svh lg:items-center lg:pt-24 lg:pb-8">
      {/* From lg up the hero is exactly one screen: headline and agent panel both scale with the window height */}
      <LightField
        heat={waiting ? 1 : 0}
        className="inset-x-0 bottom-0 -z-10 h-[820px] w-full mask-[linear-gradient(transparent,#000_22%,#000_80%,transparent)] lg:inset-y-0 lg:right-0 lg:left-[36%] lg:h-full lg:w-[64%] lg:mask-[linear-gradient(90deg,transparent_4%,#000_40%),linear-gradient(#000_74%,transparent)] lg:mask-intersect"
      />
      <div className="container-page grid items-center gap-14 md:gap-16 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] lg:gap-[clamp(2rem,5vw,4.5rem)]">
        <div>
          <h1 className="text-[clamp(2.5rem,8.4vw,4.9rem)] leading-none font-medium tracking-[-.045em] text-balance lg:text-[clamp(3rem,min(5.5vw,10svh),4.9rem)]">
            I build AI agents that do real work and know when to ask
          </h1>
          <p className="mt-7 max-w-[56ch] text-lg text-pretty text-soft">
            <b className="font-medium text-ink">I’m Gaurav Patil, an agentic AI engineer in Mumbai.</b> At Digital Health
            Associates I build healthcare agents. Outside work I’m building OpenDual, an open-source personal agent that
            runs on your own machine.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink variant="solid" href="/#work">
              See my work
            </ButtonLink>
            <ButtonLink href={GITHUB}>
              <FaGithub aria-hidden="true" />
              GitHub
            </ButtonLink>
          </div>
        </div>
        <AgentRun onWaiting={setWaiting} />
      </div>
    </section>
  );
}
