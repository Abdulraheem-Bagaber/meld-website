"use client";

import { Scissors } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { StatusDot, type DotState } from "@/components/brand/status-dot";
import type { Dictionary } from "@/content";
import { useInViewOnce } from "@/lib/use-in-view";

type Demo = Dictionary["why"]["demo"];

/** One moment of the story. The whole drawing is derived from it. */
type Frame = {
  at: number;
  /** How far the signal got: request, halfway, system, reply */
  reach: 0 | 1 | 2 | 3;
  message: keyof Demo["messages"];
  check: "idle" | "checking" | "failed" | "verified";
  severed?: boolean;
  written?: boolean;
};

const whole: Frame[] = [
  { at: 80, reach: 2, message: "checking", check: "idle" },
  { at: 750, reach: 2, message: "checking", check: "checking", written: true },
  { at: 1700, reach: 3, message: "done", check: "verified", written: true },
];

const cut: Frame[] = [
  { at: 400, reach: 1, message: "checking", check: "checking", severed: true },
  { at: 1400, reach: 1, message: "caught", check: "failed", severed: true },
  { at: 4000, reach: 2, message: "fixing", check: "idle" },
  { at: 4900, reach: 2, message: "fixing", check: "checking", written: true },
  { at: 5900, reach: 3, message: "done", check: "verified", written: true },
];

const finished = whole[whole.length - 1];
const badges: Record<Frame["check"], { state: DotState; color: string }> = {
  idle: { state: "claimed", color: "text-oud" },
  checking: { state: "claimed", color: "text-oud" },
  failed: { state: "failed", color: "text-lac" },
  verified: { state: "verified", color: "text-firuz-deep" },
};

/**
 * One line from a customer's request, through the calendar, to the reply.
 * Visitors can cut it, and see that nobody is told "done" until it is.
 */
export function ProofLine({ t }: { t: Demo }) {
  const [ref, inView] = useInViewOnce<HTMLDivElement>("0px 0px -35% 0px");
  // The server sends the finished story, so it is complete without JavaScript.
  const [frame, setFrame] = useState<Frame>(finished);
  const timers = useRef<number[]>([]);

  const run = useCallback((story: Frame[]) => {
    timers.current.forEach(window.clearTimeout);
    setFrame({ ...story[0], at: 0, reach: 0 });
    timers.current = story.map((next) => window.setTimeout(() => setFrame(next), next.at));
  }, []);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  // Play once when first seen, unless the visitor got there first or prefers stillness.
  useEffect(() => {
    if (!inView || timers.current.length > 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timers.current = [window.setTimeout(() => run(whole), 250)];
  }, [inView, run]);

  const { reach, check, message, severed = false, written = false } = frame;
  const badge = badges[check];

  return (
    <div className="proof-area">
      <div ref={ref} className="proof type-strong" data-fresh={reach === 0}>
        <p className="proof-request">{t.request}</p>

        <div className="proof-gap" data-severed={severed} data-ready={reach === 3}>
          <Wire on={reach >= 1} half="first" />
          <Wire on={reach >= 2} half="second" />
          <button type="button" onClick={() => run(cut)} className="proof-cut btn type-small type-strong">
            <Scissors size={18} aria-hidden="true" />
            {t.cut}
          </button>
        </div>

        {/* The business system, and the check on it */}
        <div className="proof-system" data-check={check}>
          <p className="flex items-center justify-between gap-3 bg-sand px-4 py-3">
            {t.day}
            <StatusDot key={badge.state} size={24} state={badge.state} className={`proof-badge ${badge.color}`} />
          </p>
          <p className="flex items-center gap-4 px-4 py-3">
            <bdi className="type-small text-stone">{t.time}</bdi>
            <span className="proof-value" data-written={written}>
              {written ? t.name : t.empty}
            </span>
          </p>
        </div>

        <Wire on={reach === 3} />

        <p role="status" className="proof-reply" data-tone={message}>
          {t.messages[message]}
        </p>
      </div>
      <p className="type-small mt-4 text-sand">{t.label}</p>
    </div>
  );
}

function Wire({ on, half }: { on: boolean; half?: "first" | "second" }) {
  return (
    <span aria-hidden="true" className="proof-wire" data-on={on} data-half={half}>
      <span />
    </span>
  );
}
