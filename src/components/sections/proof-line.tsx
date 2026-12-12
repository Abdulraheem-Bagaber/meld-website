"use client";

import { Scissors } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Nuqta, type NuqtaState } from "@/components/brand/nuqta";
import { nuqta, ring } from "@/config/logo";
import type { Dictionary } from "@/content";
import { useInViewOnce } from "@/lib/use-in-view";

type Why = Dictionary["why"];

/** One moment of the story. The whole drawing is derived from it. */
type Frame = {
  at: number;
  /** How far the signal got: request, agent, gap, system, reply */
  reach: 0 | 1 | 2 | 3 | 4;
  point: 0 | 1 | 2;
  message: keyof Why["demo"]["messages"];
  check: "idle" | "checking" | "failed" | "verified";
  severed?: boolean;
  written?: boolean;
};

const whole: Frame[] = [
  { at: 80, reach: 1, point: 0, message: "working", check: "idle" },
  { at: 750, reach: 3, point: 0, message: "working", check: "idle" },
  { at: 1500, reach: 3, point: 0, message: "working", check: "idle", written: true },
  { at: 2100, reach: 3, point: 1, message: "checking", check: "checking", written: true },
  { at: 3100, reach: 3, point: 1, message: "done", check: "verified", written: true },
  { at: 3500, reach: 4, point: 2, message: "done", check: "verified", written: true },
];

const cut: Frame[] = [
  { at: 450, reach: 1, point: 0, message: "working", check: "idle", severed: true },
  { at: 1100, reach: 2, point: 0, message: "working", check: "idle", severed: true },
  { at: 1800, reach: 2, point: 1, message: "checking", check: "checking", severed: true },
  { at: 2700, reach: 2, point: 1, message: "caught", check: "failed", severed: true },
  { at: 5000, reach: 2, point: 2, message: "fixing", check: "failed" },
  { at: 5700, reach: 3, point: 2, message: "fixing", check: "idle" },
  { at: 6400, reach: 3, point: 1, message: "checking", check: "checking", written: true },
  { at: 7300, reach: 3, point: 1, message: "done", check: "verified", written: true },
  { at: 7700, reach: 4, point: 2, message: "done", check: "verified", written: true },
];

const finished = whole[whole.length - 1];

/**
 * One line from a customer's request to a confirmed reply. Visitors choose the
 * request, and can cut the line to see that nobody is told "done" until it is.
 */
export function ProofLine({ t }: { t: Why }) {
  const { demo } = t;
  const [ref, inView] = useInViewOnce<HTMLDivElement>("0px 0px -35% 0px");
  const [chosen, setChosen] = useState(0);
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
    const start = window.setTimeout(() => run(whole), 250);
    timers.current = [start];
  }, [inView, run]);

  const scenario = demo.scenarios[chosen];
  const { reach, check, severed = false, written = false } = frame;
  const badge: NuqtaState = check === "failed" ? "failed" : check === "verified" ? "verified" : "claimed";
  const replied = reach === 4;

  return (
    <>
      <div ref={ref} className="proof" data-fresh={reach === 0}>
        {/* Requests: three teeth on one spine, like س */}
        <div role="group" aria-label={demo.pick} className="proof-requests" data-chosen={chosen}>
          {demo.scenarios.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={i === chosen}
              onClick={() => {
                setChosen(i);
                run(whole);
              }}
              className="proof-request btn type-strong"
            >
              {item.request}
            </button>
          ))}
        </div>

        <Wire on={reach >= 1} />

        {/* The agent: ق in its joined form */}
        <svg viewBox="0 0 120 132" className="proof-agent" data-busy={reach >= 1 && !replied} role="img" aria-label={demo.agent}>
          <path d={ring(60, 78, 36)} fill="none" stroke="currentColor" strokeWidth={22} />
          {[31, 89].map((x) => (
            <path key={x} d={nuqta(x, 17, 15)} fill="var(--color-firuz)" />
          ))}
        </svg>

        <div className="proof-gap" data-severed={severed} data-ready={replied}>
          <Wire on={reach >= 2} half="first" />
          <Wire on={reach >= 3} half="second" />
          <button type="button" onClick={() => run(cut)} className="proof-cut btn type-small type-strong">
            <Scissors size={18} aria-hidden="true" />
            {demo.cut}
          </button>
        </div>

        {/* The business system, and the check on it */}
        <div className="proof-system" data-check={check}>
          <p className="type-strong flex items-center justify-between gap-3 bg-sand px-4 py-3">
            {scenario.system}
            <Nuqta
              key={badge}
              size={24}
              state={badge}
              className={`proof-badge ${badge === "failed" ? "text-lac" : badge === "verified" ? "text-firuz-deep" : "text-oud"}`}
            />
          </p>
          <dl className="px-4">
            {scenario.rows.map((row, i) => {
              const target = i === 1;
              return (
                <div key={row.name} className="flex min-h-14 items-center gap-3 border-t border-line first:border-t-0">
                  <dt className="type-small w-[4.25rem] shrink-0 text-stone">
                    <bdi>{row.name}</bdi>
                  </dt>
                  <dd className={target ? "proof-value type-strong" : ""} data-written={target ? written : undefined}>
                    <bdi>{target && written ? scenario.after : row.value}</bdi>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>

        <Wire on={replied} />

        <p className="proof-reply type-strong" data-sent={replied}>
          {replied ? scenario.reply : demo.waiting}
        </p>
      </div>

      <div className="proof-notes type-small">
        <p role="status" className="type-lead type-strong" data-tone={check}>
          {demo.messages[frame.message]}
        </p>
        <p className="text-sand">{demo.label}</p>
      </div>

      <ul className="proof-points">
        {t.points.map((point, i) => (
          <li key={point.name} data-active={frame.point === i && !replied} data-done={replied}>
            <h3 className="type-heading flex items-center gap-3">
              <Nuqta size={16} state={replied || frame.point === i ? "verified" : "claimed"} className="text-firuz-bright" />
              {point.name}
            </h3>
            <p className="mt-1.5 max-w-[36ch] text-sand">{point.text}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

function Wire({ on, half }: { on: boolean; half?: "first" | "second" }) {
  return (
    <span aria-hidden="true" className="proof-wire" data-on={on} data-half={half}>
      <span />
    </span>
  );
}
