import type { CSSProperties } from "react";
import { nuqta } from "@/config/logo";

const oud = "var(--color-oud)";
const chalk = "var(--color-chalk)";
const firuz = "var(--color-firuz)";
const zafaran = "var(--color-zafaran)";

const W = 480;
const BASE = 262;

/** A position and a tilt, in drawing units. */
type Pose = [x: number, y: number, tilt: number];
type Move = [mess: Pose, order: Pose];

const tangles: Record<string, string> = {
  service: `M-1600 ${BASE}H70C150 ${BASE} 130 190 80 206S60 284 150 278 330 176 250 170 190 290 300 286 420 196 368 190 330 ${BASE} 420 ${BASE}H492`,
  sales: `M-12 ${BASE}H60C130 ${BASE} 150 214 100 212S80 290 180 284 260 226 214 224 220 292 320 284 440 216 380 212 350 ${BASE} 430 ${BASE}H492`,
  operations: `M-12 ${BASE}H50C120 ${BASE} 170 200 110 196S70 288 170 284 330 206 262 200 230 290 330 286 450 204 390 200 360 ${BASE} 440 ${BASE}H2080`,
};

/** The outer scenes carry the line on to the edges of a wide screen. */
const straight: Record<string, string> = {
  service: `M-1600 ${BASE}H492`,
  sales: `M-12 ${BASE}H492`,
  operations: `M-12 ${BASE}H2080`,
};

const visits: Move[] = [
  [
    [96, 170, 24],
    [180, 120, 0],
  ],
  [
    [392, 60, -20],
    [260, 158, 0],
  ],
  [
    [372, 204, 40],
    [300, 196, 0],
  ],
];

const papers: Move[] = [
  [
    [122, 112, -17],
    [104, 138, 0],
  ],
  [
    [222, 78, 11],
    [240, 138, 0],
  ],
  [
    [338, 138, -8],
    [376, 138, 0],
  ],
];

/**
 * Each scene is one set of objects in two arrangements: a mess, and نسق,
 * which means order. Switching moves the same objects into line.
 */
export function SolutionArt({ id, ordered, rtl }: { id: string; ordered: boolean; rtl: boolean }) {
  const place = (mess: Pose, order: Pose, i = 0): CSSProperties => {
    const [x, y, tilt] = ordered ? order : mess;
    return { transform: `translate(${rtl ? W - x : x}px, ${y}px) rotate(${rtl ? -tilt : tilt}deg)`, transitionDelay: `${i * 60}ms` };
  };
  const start = rtl ? 1 : -1;

  return (
    <svg viewBox={`0 0 ${W} 300`} className="block w-full overflow-visible" aria-hidden="true" focusable="false">
      <g transform={rtl ? `translate(${W} 0) scale(-1 1)` : undefined} fill="none" stroke={oud} strokeWidth={20}>
        <path d={straight[id]} pathLength={1} className="trace" data-drawn={ordered} />
        <path d={tangles[id]} pathLength={1} className="trace" data-drawn={!ordered} />
      </g>

      {id === "service" && (
        <>
          <g className="piece" style={{ ...place([236, 154, -5], [152, 68, 0]), opacity: ordered ? 0 : 1 }}>
            <Bubble fill={zafaran} tail={start} />
          </g>
          <g className="piece" style={place([150, 92, -13], [152, 68, 0])}>
            <Bubble fill={zafaran} tail={start} />
          </g>
          <g className="piece" style={place([312, 74, 9], [316, 174, 0], 1)}>
            <Bubble fill={ordered ? firuz : zafaran} tail={-start} answered={ordered} />
          </g>
        </>
      )}

      {id === "sales" && (
        <>
          <g className="piece" style={place([250, 122, 10], [240, 146, 0])}>
            <rect x={-98} y={-88} width={196} height={176} rx={10} fill={chalk} />
            <path d="M-98 -50V-78a10 10 0 0 1 10-10H88a10 10 0 0 1 10 10v28Z" fill={oud} />
            {[-60, -20, 20, 60].flatMap((cx) => [-26, 12, 50].map((cy) => <path key={`${cx}${cy}`} d={nuqta(cx, cy, 6)} fill="var(--color-sand)" />))}
          </g>
          {visits.map(([mess, order], i) => (
            <path key={i} d={nuqta(0, 0, 21)} fill={ordered ? firuz : zafaran} className="piece" style={place(mess, order, i)} />
          ))}
        </>
      )}

      {id === "operations" &&
        papers.map(([mess, order], i) => (
          <g key={i} className="piece" style={place(mess, order, i)}>
            <rect x={-50} y={-70} width={100} height={140} rx={8} fill={i === 1 ? zafaran : chalk} />
            <path d="M-28 -40H28M-28 -14H28M-28 12H4" stroke={oud} strokeWidth={9} />
            <path d={nuqta(25, 43, 14)} fill={firuz} style={{ opacity: ordered ? 1 : 0 }} />
          </g>
        ))}
    </svg>
  );
}

function Bubble({ fill, tail, answered = false }: { fill: string; tail: number; answered?: boolean }) {
  return (
    <>
      <path d={`M${84 * tail} -38V50L${50 * tail} 32H${-84 * tail}V-38Z`} fill={fill} stroke={fill} strokeWidth={16} strokeLinejoin="round" />
      <path d="M-58 -15H58M-58 9H16" stroke={oud} strokeWidth={9} style={{ opacity: answered ? 0 : 1 }} />
      <path d={nuqta(0, -3, 24)} fill={oud} style={{ opacity: answered ? 1 : 0 }} />
    </>
  );
}
