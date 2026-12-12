"use client";

import { RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { nuqta, ring, tooth } from "@/config/logo";
import type { Dictionary } from "@/content";
import { useInViewOnce } from "@/lib/use-in-view";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * The word نسق, drawn as the path a request takes. It always reads right to
 * left, in both languages, because mirroring it would break the word.
 *
 * ن  the request arrives        س  three systems are updated
 * ق  the loop checks the work, and its two dots are the verified outcome
 */
type Geometry = {
  viewBox: string;
  w: number; // line weight
  dot: number;
  base: number; // baseline y
  nun: { x: number; top: number; dotY: number };
  split: [request: number, agent: number]; // where one step hands over to the next
  teeth: { x: number[]; top: number };
  qaf: { cx: number; r: number; dots: [number, number]; dotY: number };
  bowl: { left: number; bottom: number; top: number; corner: number };
};

/** Stretched, as a calligrapher would with a kashida, to leave room for labels. */
const wide: Geometry = {
  viewBox: "0 0 1600 396",
  w: 40,
  dot: 32,
  base: 262,
  nun: { x: 1564, top: 112, dotY: 48 },
  split: [1500, 1180],
  teeth: { x: [1180, 1050, 920], top: 132 },
  qaf: { cx: 530, r: 62, dots: [489, 571], dotY: 84 },
  bowl: { left: 20, bottom: 372, top: 270, corner: 46 },
};

const compact: Geometry = {
  viewBox: "156 8 1186 428",
  w: 46,
  dot: 36,
  base: 300,
  nun: { x: 1300, top: 112, dotY: 46 },
  split: [1200, 1010],
  teeth: { x: [1010, 880, 750], top: 146 },
  qaf: { cx: 450, r: 70, dots: [404, 496], dotY: 86 },
  bowl: { left: 180, bottom: 412, top: 284, corner: 50 },
};

function build(g: Geometry) {
  const stem = g.qaf.cx + g.qaf.r;
  const cy = g.base - g.qaf.r;
  const left = g.qaf.cx - g.qaf.r;
  const { bowl } = g;
  const bowlPath = (end: number) =>
    `M${stem} ${cy}V${bowl.bottom - bowl.corner}Q${stem} ${bowl.bottom} ${stem - bowl.corner} ${bowl.bottom}` +
    `H${bowl.left + bowl.corner}Q${bowl.left} ${bowl.bottom} ${bowl.left} ${bowl.bottom - bowl.corner}V${end}`;
  const nunPath = (start: number, end: number) =>
    `M${g.nun.x} ${start}V${g.base - 28}Q${g.nun.x} ${g.base} ${g.nun.x - 28} ${g.base}H${end}`;

  return {
    lines: [nunPath(g.nun.top + 50, stem), ring(g.qaf.cx, cy, g.qaf.r), bowlPath(bowl.top + 40)],
    fills: [
      tooth(g.nun.x, g.nun.top, g.nun.top + 60, g.w),
      ...g.teeth.x.map((x) => tooth(x, g.teeth.top, g.base, g.w)),
      tooth(bowl.left, bowl.top, bowl.top + 50, g.w),
    ],
    /** One group per step: path, duration, delay within the step */
    signal: [
      [[nunPath(g.nun.top + 42, g.split[0]), 600, 0]],
      [[`M${g.split[0]} ${g.base}H${g.split[1]}`, 700, 0]],
      [
        [`M${g.split[1]} ${g.base}H${g.teeth.x[2]}`, 800, 0],
        ...g.teeth.x.map((x, i): [string, number, number] => [
          `M${x} ${g.base}V${g.teeth.top + 42}`,
          380,
          60 + i * 330,
        ]),
      ],
      [
        [`M${g.teeth.x[2]} ${g.base}H${stem}V${cy}`, 500, 0],
        [`M${stem} ${cy}A${g.qaf.r} ${g.qaf.r} 0 1 0 ${left} ${cy}A${g.qaf.r} ${g.qaf.r} 0 1 0 ${stem} ${cy}`, 900, 400],
      ],
      [[bowlPath(bowl.top + 42), 900, 0]],
    ] as [string, number, number][][],
    dots: [
      { d: nuqta(g.nun.x, g.nun.dotY, g.dot), step: 1 },
      { d: nuqta(g.qaf.dots[1], g.qaf.dotY, g.dot), step: 5 },
      { d: nuqta(g.qaf.dots[0], g.qaf.dotY, g.dot), step: 5 },
    ],
  };
}

const shapes = { wide: build(wide), compact: build(compact) };

/** When each step begins, in ms after the sequence starts. */
const startsAt = [300, 950, 1700, 3000, 4350];

function Word({ geometry, shape, step, className }: { geometry: Geometry; shape: ReturnType<typeof build>; step: number; className: string }) {
  return (
    <svg viewBox={geometry.viewBox} className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="var(--color-oud)" strokeWidth={geometry.w}>
        {shape.lines.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill="var(--color-oud)">
        {shape.fills.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill="none" stroke="var(--color-firuz-bright)" strokeWidth={geometry.w * 0.16}>
        {shape.signal.map((group, i) => (
          <g key={i} data-drawn={step > i}>
            {group.map(([d, duration, delay]) => (
              <path
                key={d}
                d={d}
                pathLength={1}
                className="trace"
                style={
                  {
                    "--trace": step > i ? `${duration}ms` : "0ms",
                    transitionDelay: step > i ? `${delay}ms` : "0ms",
                  } as CSSProperties
                }
              />
            ))}
          </g>
        ))}
      </g>
      {shape.dots.map(({ d, step: at }, i) => (
        <path
          key={d}
          d={d}
          fill="var(--color-firuz)"
          fillOpacity={step >= at ? 1 : 0}
          stroke="var(--color-firuz)"
          strokeWidth={5}
          style={{
            transition: "fill-opacity 260ms var(--ease-out)",
            transitionDelay: step >= at && at === 5 ? `${800 + i * 90}ms` : "0ms",
          }}
        />
      ))}
    </svg>
  );
}

/** Label boxes on the wide drawing, as percentages of its size. */
const labelPosition = [
  "xl:right-[4.8%] xl:top-[23%] xl:w-[17%]",
  "xl:right-0 xl:top-[75%] xl:w-[19%]",
  "xl:right-[25%] xl:top-[75%] xl:w-[19%]",
  "xl:right-[45.5%] xl:top-[25%] xl:w-[15%]",
  "xl:right-[72.5%] xl:top-[40%] xl:w-[19%]",
];

export function WordDiagram({ t, lang }: { t: Dictionary["hero"]["diagram"]; lang: string }) {
  const [ref, inView] = useInViewOnce<HTMLElement>("0px");
  const reduced = useReducedMotion();
  const [played, setPlayed] = useState(0);
  const timers = useRef<number[]>([]);

  const play = useCallback(() => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [
      window.setTimeout(() => setPlayed(0), 0),
      ...startsAt.map((ms, i) => window.setTimeout(() => setPlayed(i + 1), ms)),
    ];
  }, []);

  useEffect(() => {
    if (!inView) return;
    play();
    return () => timers.current.forEach(window.clearTimeout);
  }, [inView, play]);

  const step = reduced ? 5 : played;

  return (
    <figure ref={ref} className="relative">
      <div className="relative xl:pb-12" dir="rtl">
        <div role="img" aria-label={t.label}>
          <Word geometry={wide} shape={shapes.wide} step={step} className="hidden w-full xl:block" />
          <Word geometry={compact} shape={shapes.compact} step={step} className="w-full xl:hidden" />
        </div>

        {/* System names stand on the three teeth of س */}
        <div aria-hidden="true" className="type-small hidden xl:block">
          {wide.teeth.x.map((x, i) => (
            <span
              key={x}
              className="absolute top-[14%] -translate-x-1/2 whitespace-nowrap"
              style={{ left: `${(x / 1600) * 100}%` }}
            >
              {t.systems[i]}
            </span>
          ))}
        </div>

        <ol className="mt-8 grid gap-x-6 gap-y-4 md:grid-cols-5 xl:mt-0 xl:block">
          {t.steps.map((item, i) => (
            <li
              key={item.title}
              className={`type-small flex gap-3 border-t border-line pt-3 md:block md:border-t-0 md:pt-0 md:text-right xl:absolute ${labelPosition[i]}`}
              dir={lang === "ar" ? "rtl" : "ltr"}
            >
              <span className="type-strong w-4 shrink-0 tabular-nums text-firuz-deep md:me-1.5 md:w-auto">{i + 1}</span>
              <span>
                <span className="type-strong">{item.title}</span>
                <span className="block text-balance text-stone">
                  {item.text}
                  {i === 2 && <span className="xl:hidden"> ({t.systems.join(lang === "ar" ? "، " : ", ")})</span>}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <figcaption className="type-small mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-stone xl:mt-6">
        <span>{t.caption}</span>
        {!reduced && (
          <button
            type="button"
            onClick={play}
            className="btn -mx-3 inline-flex min-h-11 items-center gap-2 px-3 text-firuz-deep underline decoration-firuz-deep/40 underline-offset-4 hover:decoration-current"
          >
            <RotateCcw size={16} strokeWidth={2} aria-hidden="true" />
            {t.replay}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
