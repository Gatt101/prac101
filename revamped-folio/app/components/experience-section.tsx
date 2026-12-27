import type { ReactNode } from "react";
import { Timeline } from "@/components/ui/timeline";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

type Checkpoint = { date: string; title: string; note?: string; milestone?: boolean };

const college: Checkpoint[] = [
  { date: "Nov 2022", title: "College started", milestone: true },
  { date: "Oct 2023", title: "M-toolKit", note: "My first desktop app, a student toolkit in Java" },
  { date: "Jan 2025", title: "E-Store", note: "A full shop with Angular and Spring Boot" },
  { date: "Mar 2025", title: "Bone Fracture Detection", note: "Finding fractures on X-rays with YOLO" },
  { date: "Jul 2025", title: "NextCV Coach", note: "AI feedback on your CV" },
  { date: "Aug 2025", title: "Briefly", note: "arXiv papers as short stories" },
  { date: "Sep 2025", title: "OrthoAssist", note: "The X-ray idea, rebuilt around agents" },
  {
    date: "2025",
    title: "Awards",
    note: "Won the National Project Showcase and the Oscillations paper contest, top 20 at the PIWOT hackathon",
  },
  { date: "Jul 2026", title: "College completed", note: "CGPA 8.6 out of 10", milestone: true },
];

const outsideWork: Checkpoint[] = [
  { date: "Sep 2026", title: "Agent Approval Testkit", note: "Checks that agents run only what a human approved" },
  { date: "Nov 2026", title: "OpenDual", note: "My open-source personal agent, and what I’m building now", milestone: true },
];

const shipped = [
  ["Agent runtime", "A reusable Python loop with tool policies, consent gates and support for three model providers."],
  ["Voice and text companion", "A React Native and FastAPI app with real-time voice and memory that asks for consent."],
  ["Live meeting agent", "Joins calls, reasons in the background and answers at a natural pause."],
  ["Research RAG", "An agent that picks its own sources across news, video and papers."],
];

function Checkpoints({ items }: { items: Checkpoint[] }) {
  return (
    <ol className="relative max-w-[680px]">
      <span aria-hidden="true" className="absolute inset-y-[22px] left-1 w-px bg-line-strong" />
      {items.map(({ date, title, note, milestone }) => (
        <li
          key={title}
          data-mark=""
          className="group/cp relative grid py-2.5 pl-7 text-soft sm:grid-cols-[5.25rem_minmax(0,1fr)] sm:gap-4"
        >
          <span
            aria-hidden="true"
            className={cn(
              "absolute top-[18px] left-0 size-[9px] rounded-full bg-[#3a3a3e] ring-4 ring-page transition-colors duration-350",
              milestone ? "group-data-on/cp:bg-ink" : "group-data-on/cp:bg-agent",
            )}
          />
          <span className="text-mute tabular-nums">{date}</span>
          <p>
            <b className="mr-1.5 font-[550] text-ink max-sm:block">{title}</b> {note}
          </p>
        </li>
      ))}
    </ol>
  );
}

function Entry({
  id,
  dates,
  place,
  role,
  org,
  children,
}: {
  id?: string;
  dates: string;
  place: string;
  role: string;
  org: string;
  children: ReactNode;
}) {
  return (
    <li
      id={id}
      data-mark=""
      className="group/ev relative grid gap-3.5 pb-16 pl-9 last:pb-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-8 md:pb-22 md:pl-15 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
    >
      <span
        aria-hidden="true"
        className="absolute top-2.5 left-px size-3.5 rounded-full border-2 border-[#3a3a3e] bg-page transition-colors duration-350 group-data-on/ev:border-agent group-data-on/ev:bg-agent md:left-[9px]"
      />
      <div className="self-start md:sticky md:top-26">
        <p className="text-[1.6rem] leading-[1.1] font-medium tracking-[-.035em] text-balance text-[#77777c] transition-colors duration-350 group-data-on/ev:text-ink lg:text-[clamp(1.6rem,2.7vw,2.2rem)]">
          {dates}
        </p>
        <p className="mt-2 text-sm text-mute">{place}</p>
      </div>
      <div>
        <h3 className="text-2xl leading-tight font-[550] tracking-[-.025em]">{role}</h3>
        <p className="mt-1 text-soft">{org}</p>
        {children}
      </div>
    </li>
  );
}

function LatencyChart() {
  return (
    <div
      role="img"
      aria-label="Response time on a patient-facing agent fell from about 15 seconds to about 9 seconds"
      className="mt-7 max-w-[640px] rounded-2xl border border-line bg-raised px-6 pt-5 pb-6"
    >
      <p className="font-[550]">Response time on a patient-facing agent</p>
      <div className="mt-3 grid grid-cols-[3.75rem_1fr] items-center gap-3 text-sm text-soft">
        <span>Before</span>
        <span className="flex h-8 items-center rounded-lg bg-[#2a2a2e] pl-3 font-[550] text-ink">about 15 s</span>
        <span>After</span>
        <span className="flex h-8 w-[60%] items-center rounded-lg bg-agent pl-3 font-[550] whitespace-nowrap text-[#07142f]">
          about 9 s
        </span>
      </div>
    </div>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="container-page scroll-mt-0 py-24 md:-scroll-mt-4 md:py-36">
      <SectionHeading title="Experience" />
      <Timeline>
        <Entry
          dates="Nov 2022 to Jul 2026"
          place="College"
          role="B.E. in Computer Engineering"
          org="Vidyavardhini’s College of Engineering and Technology, Vasai"
        >
          <div className="mt-6">
            <Checkpoints items={college} />
          </div>
        </Entry>

        <Entry
          dates="Dec 2025 to Apr 2026"
          place="Internship, remote"
          role="AI Engineer Intern"
          org="Digital Health Associates"
        >
          <p className="mt-4 max-w-[64ch] text-pretty text-[#d3d3d2]">
            Joined during my final year. Built retrieval pipelines with hybrid search and re-ranking, and FastAPI services
            that stream answers from LLM agents.
          </p>
        </Entry>

        <Entry
          id="current-role"
          dates="2026 to now"
          place="Full-time, remote"
          role="Agentic AI Engineer"
          org="Digital Health Associates"
        >
          <p className="mt-4 max-w-[64ch] text-pretty text-[#d3d3d2]">
            The internship turned into a full-time role. I own AI and backend work on healthcare agents, from the model loop
            to the app people hold.
          </p>
          <LatencyChart />
          <ul className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {shipped.map(([title, text]) => (
              <li key={title} className="text-soft">
                <b className="block font-[550] text-ink">{title}</b>
                {text}
              </li>
            ))}
          </ul>
          <h4 className="mt-9 mb-2 font-[550]">Outside work</h4>
          <Checkpoints items={outsideWork} />
        </Entry>
      </Timeline>
    </section>
  );
}
