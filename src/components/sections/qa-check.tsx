"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import { RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Nuqta, type NuqtaState } from "@/components/brand/nuqta";
import type { Dictionary } from "@/content";
import { useInViewOnce } from "@/lib/use-in-view";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useRoving } from "@/lib/use-roving";

type Qa = Dictionary["qa"];

/** Beats: request, reply, calendar, five checks, verdict. */
const CHECKS_FROM = 4;
const LAST = CHECKS_FROM + 5;
const beatAt = [100, 900, 2000, 2700, 3050, 3350, 3620, 3870, 4300];

/** Fetched after hydration. Until then the finished state from the server stays up. */
const loadAnimation = () => import("@/lib/motion-features").then((module) => module.default);

const ease = [0.23, 1, 0.32, 1] as const;

/** Appears in place. Space is always reserved, so nothing shifts. */
function Beat({ show, y = 8, className, children }: { show: boolean; y?: number; className?: string; children: React.ReactNode }) {
  return (
    <m.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : y }}
      transition={show ? { duration: 0.35, ease } : { duration: 0 }}
      aria-hidden={!show}
      className={className}
    >
      {children}
    </m.div>
  );
}

function Message({ from, children, side }: { from: string; children: React.ReactNode; side: "in" | "out" }) {
  return (
    <div className={side === "out" ? "ms-auto w-fit max-w-[88%]" : "w-fit max-w-[88%]"}>
      <p className={`type-small text-sand ${side === "out" ? "text-end" : ""}`}>{from}</p>
      <p className={`mt-1 rounded-md px-4 py-3 ${side === "out" ? "rounded-se-none bg-plaster text-oud" : "rounded-ss-none bg-oud-line text-plaster"}`}>
        {children}
      </p>
    </div>
  );
}

export function QaCheck({ t }: { t: Qa }) {
  const [ref, inView] = useInViewOnce<HTMLDivElement>("0px 0px -35% 0px");
  const reduced = useReducedMotion();
  const [scenario, setScenario] = useState(0);
  // Server-rendered as finished, so the story is complete without JavaScript.
  const [played, setPlayed] = useState(LAST);
  const timers = useRef<number[]>([]);

  const play = useCallback((from = 0) => {
    timers.current.forEach(window.clearTimeout);
    const offset = from > 0 ? beatAt[from - 1] : 0;
    timers.current = [
      window.setTimeout(() => setPlayed(from), 0),
      ...beatAt.slice(from).map((ms, i) => window.setTimeout(() => setPlayed(from + i + 1), ms - offset)),
    ];
  }, []);

  useEffect(() => {
    if (!inView) return;
    play();
    return () => timers.current.forEach(window.clearTimeout);
  }, [inView, play]);

  const choose = (index: number) => {
    setScenario(index);
    // The conversation is identical every time, so only replay what differs.
    play(2);
  };
  const { onKeyDown, register } = useRoving(t.scenarios.length, choose);

  const beat = reduced ? LAST : played;
  const current = t.scenarios[scenario];
  const failed = current.failAt >= 0;
  const done = beat >= LAST;

  const checkState = (i: number): { state: NuqtaState; reached: boolean } => {
    if (beat < CHECKS_FROM + i) return { state: "claimed", reached: true };
    if (failed && i === current.failAt) return { state: "failed", reached: true };
    if (failed && i > current.failAt) return { state: "claimed", reached: false };
    return { state: "verified", reached: true };
  };

  return (
    <LazyMotion features={loadAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div ref={ref} className="mt-14 lg:mt-20">
          <p id="qa-pick" className="type-strong">
            {t.pick}
          </p>
          <div role="tablist" aria-labelledby="qa-pick" className="mt-4 grid gap-px bg-oud-line p-px sm:grid-cols-3">
            {t.scenarios.map((item, i) => {
              const selected = i === scenario;
              return (
                <button
                  key={item.id}
                  ref={register(i)}
                  type="button"
                  role="tab"
                  id={`qa-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls="qa-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => choose(i)}
                  onKeyDown={(event) => onKeyDown(event, i)}
                  className={`dot-trigger relative flex min-h-14 items-center gap-3 px-5 py-3 text-start transition-colors duration-150 focus-visible:z-10 ${
                    selected ? "bg-plaster text-oud" : "bg-oud text-plaster hover:bg-oud-soft"
                  }`}
                >
                  <Nuqta size={14} className={selected ? "text-firuz" : "text-firuz-bright"} />
                  <span className="type-strong">{item.name}</span>
                </button>
              );
            })}
          </div>

          <div
            id="qa-panel"
            role="tabpanel"
            aria-labelledby={`qa-tab-${current.id}`}
            tabIndex={0}
            className="grid border-x border-b border-oud-line lg:grid-cols-2"
          >
            {/* What the agent said */}
            <section className="border-b border-oud-line p-5 sm:p-8 lg:border-e lg:border-b-0">
              <h3 className="type-heading flex items-center gap-3">
                <Nuqta size={18} className="text-firuz-bright" />
                {t.saidTitle}
              </h3>
              <div className="mt-7 space-y-5">
                <Beat show={beat >= 1}>
                  <Message from={t.customer} side="out">
                    {t.request}
                  </Message>
                </Beat>
                <Beat show={beat >= 2}>
                  <Message from={t.agent} side="in">
                    {t.reply}
                  </Message>
                </Beat>
                <Beat show={done && current.followUp !== ""}>
                  <Message from={t.agent} side="in">
                    {current.followUp || t.scenarios[0].followUp}
                  </Message>
                </Beat>
              </div>
            </section>

            {/* What actually happened */}
            <section className="p-5 sm:p-8">
              <h3 className="type-heading flex items-center gap-3">
                <Nuqta
                  size={18}
                  state={done ? (failed ? "failed" : "verified") : "claimed"}
                  className={done && failed ? "text-lac-bright" : "text-firuz-bright"}
                />
                {t.showsTitle}
              </h3>

              <Beat show={beat >= 3} y={0} className="mt-7">
                <p className="type-small text-sand">{t.day}</p>
                <ul className="mt-2 border-t border-oud-line">
                  {t.hours.map((hour, i) => (
                    <li key={hour} className="flex items-stretch gap-4 border-b border-oud-line py-2">
                      <span className="type-small w-12 shrink-0 py-2 tabular-nums text-sand">{hour}</span>
                      <span className="flex min-h-10 flex-1 gap-2">
                        {i === 1 &&
                          (current.entries === 0 ? (
                            <span className="type-small flex flex-1 items-center border border-dashed border-lac-bright px-3 text-lac-bright">
                              {t.empty}
                            </span>
                          ) : (
                            Array.from({ length: current.entries }, (_, n) => (
                              <span
                                key={n}
                                className={`type-small type-strong flex flex-1 items-center px-3 leading-tight ${
                                  n === 0 ? "bg-firuz text-oud" : "border border-lac-bright text-lac-bright"
                                }`}
                              >
                                {t.booking}
                              </span>
                            ))
                          ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </Beat>

              <h4 className="type-strong mt-8">{t.checksTitle}</h4>
              <ul className="mt-2 grid gap-x-8 sm:grid-cols-2">
                {t.checks.map((check, i) => {
                  const { state, reached } = checkState(i);
                  const label = !reached ? t.notReached : t.legend[state];
                  return (
                    <li key={check} className={`flex items-center gap-3 py-1.5 ${reached ? "" : "text-sand"}`}>
                      <Nuqta size={15} state={state} className={state === "failed" ? "text-lac-bright" : reached ? "text-firuz-bright" : "text-sand"} />
                      <span>{check}</span>
                      <span className="sr-only">: {label}</span>
                    </li>
                  );
                })}
              </ul>
            </section>

            <div className="border-t border-oud-line bg-oud-soft p-5 sm:p-8 lg:col-span-2">
              <div role="status" className="min-h-[6.5rem] sm:min-h-[4.5rem]">
                <Beat show={done}>
                  <p className={`type-heading ${failed ? "text-lac-bright" : "text-firuz-bright"}`}>{current.verdict}</p>
                  <p className="mt-1 max-w-[70ch]">{current.detail}</p>
                </Beat>
              </div>
            </div>
          </div>

          <div className="type-small mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-sand">
            <p>{t.disclaimer}</p>
            {!reduced && (
              <button
                type="button"
                onClick={() => play()}
                className="btn -mx-3 inline-flex min-h-11 items-center gap-2 px-3 text-firuz-bright underline decoration-current/40 underline-offset-4 hover:decoration-current"
              >
                <RotateCcw size={16} strokeWidth={2} aria-hidden="true" />
                {t.replay}
              </button>
            )}
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
