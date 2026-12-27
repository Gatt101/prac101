import type { ReactNode } from "react";
import { FaGithub } from "react-icons/fa6";
import { ButtonLink } from "@/components/ui/button";
import { TiltCard } from "@/components/ui/tilt-card";
import type { Project } from "@/lib/projects";

export function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag} className="rounded-lg bg-chip px-2.5 py-0.5 text-xs text-soft">
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({ title, visit, visitLabel = "Visit", code }: { title: string; visit?: string; visitLabel?: string; code: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {visit && (
        <ButtonLink variant="solid" href={visit} aria-label={`Visit ${title}`}>
          {visitLabel}
        </ButtonLink>
      )}
      <ButtonLink href={code} aria-label={`${title} code on GitHub`}>
        <FaGithub aria-hidden="true" />
        Code
      </ButtonLink>
    </div>
  );
}

type Props = Omit<Project, "image"> & { media: ReactNode; visitLabel?: string };

export function ProjectCard({ title, description, tags, media, ...links }: Props) {
  return (
    <TiltCard>
      {media}
      <div className="flex flex-1 flex-col px-3 pt-5 pb-2.5">
        <h3 className="text-xl leading-tight font-[550] tracking-[-.025em] lg:text-2xl">{title}</h3>
        <p className="mt-2 mb-4 text-base text-pretty text-soft">{description}</p>
        <Tags tags={tags} />
        <div className="mt-auto pt-5">
          <ProjectLinks title={title} {...links} />
        </div>
      </div>
    </TiltCard>
  );
}
