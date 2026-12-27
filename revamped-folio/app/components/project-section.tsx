import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { LightField } from "@/components/ui/light-field";
import { TiltCard } from "@/components/ui/tilt-card";
import { approvalTestkit, opendual, orthoassist } from "@/lib/projects";
import opendualShot from "@/public/images/projects/opendual.webp";
import orthoassistShot from "@/public/images/projects/orthoassist.webp";
import { ApprovalDemo } from "./approval-demo";
import { ProjectCard, ProjectLinks, Tags } from "./project-card";
import { SectionHeading } from "./section-heading";

const facts = [
  ["Desktop, terminal and Android,", "paired with end-to-end encryption"],
  ["Your choice of model,", "from Claude and OpenAI to one on your own machine"],
  ["Joins Google Meet and Zoom", "through OpenMeet, and answers aloud"],
];

function OpenDualCard() {
  return (
    <TiltCard id="opendual" damping={150}>
      {/* On phones the screenshot runs off the right edge, so its text stays readable */}
      <div className="relative overflow-hidden rounded-[10px] bg-well pt-7 pl-5 md:px-[clamp(1.5rem,8vw,7rem)] md:pt-14">
        <LightField heat={0.42} rib={38} className="inset-0 size-full" />
        <Image
          src={opendualShot}
          alt="OpenDual desktop app: a chat with a personal agent, and a sidebar of bots that each do one job"
          sizes="(max-width: 767px) 170vw, (max-width: 1184px) 85vw, 930px"
          className="relative h-auto w-[170%] max-w-none rounded-tl-xl shadow-[0_0_0_1px_rgb(255_255_255/.16),0_32px_80px_rgb(0_0_0/.6)] md:w-full md:rounded-t-[14px]"
        />
      </div>
      <div className="grid gap-6 px-3 pt-6 pb-3 md:grid-cols-2 md:gap-10 md:px-5 md:pt-8 md:pb-5 lg:gap-14">
        <div>
          <h3 className="text-[clamp(2.1rem,3.6vw,3rem)] leading-tight font-medium tracking-[-.04em]">OpenDual</h3>
          <p className="mt-3 mb-5 text-pretty text-soft">{opendual.description}</p>
          <Tags tags={opendual.tags} />
          <div className="mt-6">
            <ProjectLinks {...opendual} />
          </div>
        </div>
        <ul className="grid content-start gap-3 md:pt-2">
          {facts.map(([lead, rest]) => (
            <li key={lead} className="border-b border-line pb-3 text-soft last:border-0">
              <b className="font-medium text-ink">{lead}</b> {rest}
            </li>
          ))}
        </ul>
      </div>
    </TiltCard>
  );
}

export default function ProjectSection() {
  return (
    <section id="work" className="container-page scroll-mt-8 pt-16 pb-24 md:-scroll-mt-4 md:py-36">
      <SectionHeading title="Featured work">
        What I’m building now: agents, and the tools that keep them honest.
      </SectionHeading>

      <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 md:gap-6 lg:grid-cols-12">
        <div className="col-span-full">
          <OpenDualCard />
        </div>
        <div className="lg:col-span-7">
          <ProjectCard
            {...orthoassist}
            media={
              <Image
                src={orthoassistShot}
                alt="OrthoAssist home page: X-ray reports, already drafted, beside a hand X-ray"
                sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 660px"
                className="h-52 w-full shrink-0 rounded-[10px] object-cover object-left-top md:h-80"
              />
            }
          />
        </div>
        <div className="lg:col-span-5">
          <ProjectCard {...approvalTestkit} media={<ApprovalDemo />} />
        </div>
      </div>

      <ButtonLink href="/projects" className="mt-10">
        See all projects
      </ButtonLink>
    </section>
  );
}
