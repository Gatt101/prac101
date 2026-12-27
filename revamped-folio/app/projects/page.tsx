import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { approvalTestkit, archive, opendual, openmeet, orthoassist } from "@/lib/projects";
import opendualShot from "@/public/images/projects/opendual.webp";
import orthoassistShot from "@/public/images/projects/orthoassist.webp";
import { ApprovalDemo } from "../components/approval-demo";
import { ProjectCard } from "../components/project-card";
import { SectionHeading } from "../components/section-heading";

const title = "AI agent projects";
const description = "OpenDual, OrthoAssist and other AI projects by Gaurav Patil, plus earlier work from research tools to college builds.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/projects",
    siteName: "Gaurav Patil",
    type: "website",
    // Setting openGraph here drops the image the root layout would pass down, so name it again
    images: { url: "/opengraph-image.png", width: 1200, height: 630, alt: "Gaurav Patil, agentic AI engineer in Mumbai" },
  },
};

const current = [
  { ...opendual, image: opendualShot, alt: "OpenDual desktop app: a chat with a personal agent" },
  { ...orthoassist, image: orthoassistShot, alt: "OrthoAssist home page, beside a hand X-ray" },
];

/** An example of a call: OpenMeet drafts what you ask for and waits for a yes. */
function MeetingPreview() {
  return (
    <div className="flex min-h-[304px] flex-col gap-3 rounded-[10px] bg-well p-5 md:h-80">
      <div className="mr-8 self-start rounded-[10px] bg-chip px-3.5 py-2.5">
        <p className="text-xs text-mute">You, in the call</p>
        <p className="text-base">OpenMeet, file a ticket for that</p>
      </div>
      <div className="ml-8 self-end rounded-[10px] bg-chip px-3.5 py-2.5">
        <p className="text-xs text-mute">OpenMeet</p>
        <p className="text-base">I’ve drafted it. Shall I file it?</p>
      </div>
      <p className="mt-auto flex items-center gap-2.5 text-sm font-medium text-human">
        <span aria-hidden="true" className="size-2 rounded-full bg-human" />
        Waiting for your approval
      </p>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <main id="main" className="container-page pt-28 pb-24 md:pt-32 md:pb-36">
      <ButtonLink href="/#work">Back to home</ButtonLink>
      <h1 className="mt-9 text-[clamp(2.75rem,5.5vw,4.9rem)] leading-none font-medium tracking-[-.045em]">All projects</h1>

      <section className="mt-16 md:mt-20">
        <SectionHeading title="Current projects" />
        <div className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2 md:gap-6">
          {current.map(({ image, alt, ...project }) => (
            <ProjectCard
              key={project.title}
              {...project}
              media={
                <Image
                  src={image}
                  alt={alt}
                  priority
                  sizes="(max-width: 767px) 92vw, (max-width: 1184px) 46vw, 560px"
                  className="h-52 w-full shrink-0 rounded-[10px] object-cover object-left-top md:h-80"
                />
              }
            />
          ))}
          <ProjectCard {...openmeet} media={<MeetingPreview />} />
          <ProjectCard {...approvalTestkit} media={<ApprovalDemo />} />
        </div>
      </section>

      <section className="mt-24 md:mt-36">
        <SectionHeading title="Earlier work">From research tools to college builds.</SectionHeading>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 md:mt-10 md:gap-6 lg:grid-cols-3">
          {archive.map(({ image, ...project }) => (
            <ProjectCard
              key={project.title}
              {...project}
              media={
                <Image
                  src={image}
                  alt={`${project.title} screenshot`}
                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 370px"
                  className="aspect-[2.1] w-full shrink-0 rounded-[10px] object-cover object-top"
                />
              }
            />
          ))}
        </div>
      </section>
    </main>
  );
}
