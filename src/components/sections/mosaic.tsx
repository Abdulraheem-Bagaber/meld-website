import type { CSSProperties } from "react";
import { nuqta, ring } from "@/config/logo";
import type { Dictionary, Locale } from "@/content";

const oud = "var(--color-oud)";
const chalk = "var(--color-chalk)";
const firuz = "var(--color-firuz)";
const sand = "var(--color-sand)";
const zafaran = "var(--color-zafaran)";

const S = 600;
const at = (ms: number) => ({ "--at": `${ms}ms` }) as CSSProperties;

/**
 * One customer message, carried along one line to a finished job. Nine tiles,
 * like a tiled wall. The middle tile is the agent: a ring and two dots. It looks the
 * same in both directions, so the picture can mirror without breaking it.
 *
 * The motion is CSS only and plays once. Without it the finished state shows.
 */
export function Mosaic({ t, locale }: { t: Dictionary["hero"]; locale: Locale }) {
  const rtl = locale === "ar";
  /** Mirrors a centre point in Arabic. */
  const x = (value: number) => (rtl ? S - value : value);
  const tile = (left: number, top: number, w: number, fill: string) => (
    <rect x={rtl ? S - left - w * 200 : left} y={top} width={w * 200 + 0.5} height={200.5} fill={fill} />
  );
  const line = `M${x(84)} 190V312Q${x(84)} 360 ${x(132)} 360H${x(452)}Q${x(500)} 360 ${x(500)} 408V450`;
  const calendar = x(500);

  return (
    <div role="img" aria-label={t.picture} className="mosaic @container relative aspect-square w-full overflow-hidden">
      <svg viewBox={`0 0 ${S} ${S}`} className="block size-full" aria-hidden="true" focusable="false">
        {tile(0, 0, 2, zafaran)}
        {tile(400, 0, 1, "var(--color-firuz-deep)")}
        {tile(0, 200, 1, "var(--color-firuz-pale)")}
        {tile(200, 200, 1, firuz)}
        {tile(400, 200, 1, sand)}
        {tile(0, 400, 1, "var(--color-firuz-deep)")}
        {tile(200, 400, 2, oud)}

        {/* The customer */}
        <circle cx={x(84)} cy={96} r={31} fill={oud} />
        <path d={`M${x(84) - 58} 200a58 58 0 0 1 116 0Z`} fill={oud} />

        {/* Any hour of the day */}
        <path d={ring(x(500), 100, 56)} fill="none" stroke={chalk} strokeWidth={22} />
        <path d={`M${x(500)} 106V66`} stroke={chalk} strokeWidth={12} className="clock-minute" style={{ transformOrigin: `${x(500)}px 100px` }} />
        <path d={`M${x(500)} 100L${x(500) + 19} 111`} stroke={zafaran} strokeWidth={12} />

        {/* The calendar: one visit moves to its new day */}
        <rect x={calendar - 66} y={220} width={132} height={106} rx={8} fill={chalk} />
        <path d={`M${calendar - 66} 244V228a8 8 0 0 1 8-8h116a8 8 0 0 1 8 8v16Z`} fill={oud} />
        {[0, 1, 2, 3].flatMap((c) =>
          [0, 1].map((r) => <path key={`${c}${r}`} d={nuqta(calendar - 45 + c * 30, 267 + r * 33, 5)} fill={sand} />),
        )}
        <path
          d={nuqta(calendar + (rtl ? -15 : 15), 300, 16)}
          fill={firuz}
          className="visit"
          style={{ ...at(2300), "--from": `${rtl ? 60 : -60}px, -33px` } as CSSProperties}
        />

        {/* The line, and the agent it runs through */}
        <path d={line} fill="none" stroke={oud} strokeWidth={26} />
        <path d={ring(300, 312, 48)} fill="none" stroke={oud} strokeWidth={26} />
        <path d={`M${x(500)} 400V460`} stroke={firuz} strokeWidth={26} />
        <path d={line} pathLength={1} fill="none" stroke="var(--color-firuz-bright)" strokeWidth={5} className="signal" style={at(700)} />
        {[268, 332].map((cx) => (
          <path key={cx} d={nuqta(cx, 229, 19)} fill={chalk} stroke={chalk} strokeWidth={5} className="settle" style={at(1700)} />
        ))}

        {/* An order, packed */}
        <rect x={x(100) - 54} y={458} width={108} height={90} rx={4} fill={zafaran} />
        <path d={`M${x(100) - 14} 458h28v40l-14-9-14 9Z`} fill={oud} />
      </svg>

      <p className="bubble pop rounded-es-none bg-chalk" style={{ ...at(150), insetInlineStart: "26%", width: "37%", top: "6%" }}>
        {t.request}
      </p>
      <p className="bubble pop rounded-se-none bg-firuz" style={{ ...at(2900), insetInlineStart: "41%", width: "51%", top: "75%" }}>
        {t.reply}
      </p>
    </div>
  );
}
