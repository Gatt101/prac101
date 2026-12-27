"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { EMAIL, mailto } from "@/lib/site";
import { cn } from "@/lib/utils";

type Run = {
  question: string;
  steps: { call: string; result: string }[];
  answer: string;
  gate: { ask: string; call: string; approved: string; act: () => void };
};

/** Scrolls there and moves focus too, so the next Tab continues from the place the visitor was taken to. */
const goTo = (id: string) => {
  const target = document.getElementById(id);
  target?.setAttribute("tabindex", "-1");
  target?.focus({ preventScroll: true });
  target?.scrollIntoView();
};

const runs: Run[] = [
  {
    question: "What is he building?",
    steps: [
      { call: 'search_projects(status="active")', result: "Found OpenDual, OrthoAssist and Agent Approval Testkit" },
      { call: 'read_repo("OpenDual")', result: "834 of 856 commits are his" },
    ],
    answer: "Mostly OpenDual, an open-source personal agent that runs on your own machine and joins your meetings.",
    gate: {
      ask: "Take you to OpenDual?",
      call: 'scroll_to("opendual")',
      approved: "Approved. Taking you there.",
      act: () => {
        goTo("opendual");
        const card = document.getElementById("opendual");
        card?.toggleAttribute("data-hit", true);
        setTimeout(() => card?.removeAttribute("data-hit"), 2600);
      },
    },
  },
  {
    question: "What has he shipped?",
    steps: [
      { call: 'read_experience("Digital Health Associates")', result: "There since December 2025" },
      { call: 'find_result("latency")', result: "About 15 s down to about 9 s" },
    ],
    answer: "Healthcare agents for voice, text and live meetings, plus the runtime they share.",
    gate: {
      ask: "Take you to his current role?",
      call: 'scroll_to("current_role")',
      approved: "Approved. Taking you there.",
      act: () => goTo("current-role"),
    },
  },
  {
    question: "How do I reach him?",
    steps: [{ call: "read_contact()", result: "Email, GitHub, LinkedIn and X" }],
    answer: "Email is best. I can start a draft for you to finish and send.",
    gate: {
      ask: "Open a draft in your email app?",
      call: `draft_email(to="${EMAIL}")`,
      approved: "Approved. Opening your email app.",
      act: () => {
        location.href = mailto("Hello from your portfolio");
      },
    },
  },
];

const dots = {
  done: "bg-agent",
  busy: "border-2 border-agent",
  waiting: "bg-human ring-[5px] ring-human/20",
  denied: "bg-stop",
};

function Step({ status = "done", children }: { status?: keyof typeof dots; children: ReactNode }) {
  return (
    <li className="group relative pb-5 pl-7 lg:pb-4">
      <span aria-hidden="true" className={cn("absolute top-[9px] left-1 size-[9px] rounded-full", dots[status])} />
      <span aria-hidden="true" className="absolute top-6 -bottom-1 left-2 w-px bg-line-strong group-last:hidden" />
      {children}
    </li>
  );
}

/**
 * Scripted agent run that stops at a real approval gate.
 * `stage` counts what is on screen: two per step (calling, returned), then the answer, then the gate.
 */
export function AgentRun({ onWaiting }: { onWaiting: (waiting: boolean) => void }) {
  const [{ index, stage, decision }, setState] = useState({
    index: 0,
    stage: 0,
    decision: null as "approved" | "denied" | null,
  });
  const listRef = useRef<HTMLOListElement>(null);

  const { steps, answer, gate } = runs[index];
  const answerStage = steps.length * 2;
  const gateStage = answerStage + 1;
  const waiting = stage === gateStage && !decision;

  useEffect(() => {
    if (stage >= gateStage) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = still ? 0 : stage === answerStage ? 480 : stage % 2 ? 260 : 720;
    const timer = setTimeout(() => setState((s) => ({ ...s, stage: s.stage + 1 })), delay);
    return () => clearTimeout(timer);
  }, [index, stage, answerStage, gateStage]);

  useEffect(() => onWaiting(waiting), [waiting, onWaiting]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [index, stage, decision]);

  const decide = (next: "approved" | "denied") => {
    setState((s) => ({ ...s, decision: next }));
    listRef.current?.focus({ preventScroll: true }); // the button that had focus is about to go
    if (next === "approved") gate.act();
  };

  return (
    <div className="flex h-[660px] flex-col overflow-hidden rounded-[20px] border border-white/14 bg-[#09090b]/90 shadow-[0_32px_80px_rgb(0_0_0/.5)] backdrop-blur-xl md:h-[600px] lg:h-[clamp(520px,100svh-8rem,668px)]">
      <div className="border-b border-line py-5 lg:py-4">
        <p id="ask-label" className="mb-3 px-5 font-[550] lg:mb-2">
          Ask my agent about me
        </p>
        {/* One swipeable row on phones, so the run itself stays on screen */}
        <div
          role="group"
          aria-labelledby="ask-label"
          className="flex gap-2 px-5 py-1 -my-1 max-md:snap-x max-md:scroll-px-5 max-md:overflow-x-auto max-md:[scrollbar-width:none] md:flex-wrap"
        >
          {runs.map((run, i) => (
            <button
              key={run.question}
              type="button"
              aria-pressed={i === index}
              onClick={() => setState({ index: i, stage: 0, decision: null })}
              className="min-h-11 shrink-0 snap-start rounded-xl border border-line bg-white/5 px-3.5 text-xs text-soft lg:px-3 lg:text-[.8125rem] transition-colors hover:bg-white/9 hover:text-ink aria-pressed:border-transparent aria-pressed:bg-ink aria-pressed:text-[#0a0a0b]"
            >
              {run.question}
            </button>
          ))}
        </div>
      </div>

      <ol
        ref={listRef}
        aria-live="polite"
        aria-label="Agent run"
        tabIndex={0}
        className="flex-1 overflow-auto px-5 pt-5 pb-3 lg:pt-4 lg:pb-0 [scrollbar-color:#3a3a3e_transparent] [scrollbar-width:thin] focus-visible:-outline-offset-6 focus-visible:outline-1"
      >
        {steps.map(({ call, result }, i) =>
          stage < i * 2 ? null : (
            <Step key={`${index}-${i}`} status={stage === i * 2 ? "busy" : "done"}>
              <code className="wrap-anywhere">{call}</code>
              {stage > i * 2 && <span className="block text-xs text-soft">{result}</span>}
            </Step>
          ),
        )}
        {stage >= answerStage && <Step>{answer}</Step>}
        {waiting && (
          <Step status="waiting">
            <div className="-mt-1 rounded-[14px] border border-human/55 bg-human/7 p-4">
              <p className="leading-snug font-[550]">{gate.ask}</p>
              <code className="mt-1.5 mb-3.5 block text-soft wrap-anywhere">{gate.call}</code>
              <div className="flex flex-wrap gap-2">
                <Button variant="approve" onClick={() => decide("approved")}>
                  Approve
                </Button>
                <Button onClick={() => decide("denied")}>Deny</Button>
              </div>
            </div>
          </Step>
        )}
        {decision === "approved" && <Step>{gate.approved}</Step>}
        {decision === "denied" && <Step status="denied">Denied. Nothing ran.</Step>}
      </ol>

      <p className="border-t border-line px-5 pt-3 pb-3.5 text-xs text-mute">
        I wrote these answers in advance, but the approval step is real.
      </p>
    </div>
  );
}
