import type { CSSProperties } from "react";
import { dot, ring } from "@/config/logo";
import type { Dictionary, Locale } from "@/content";

const oud = "var(--color-oud)";
const chalk = "var(--color-chalk)";
const firuz = "var(--color-firuz)";
const zafaran = "var(--color-zafaran)";

const S = 600;
const at = (ms: number) => ({ "--at": `${ms}ms` }) as CSSProperties;

/**
 * One customer message, carried along one line through the agent to a reply.
 * Three bands and nothing else: a customer, the agent, the answer.
 *
 * The motion is CSS only and plays once. Without it the finished state shows.
 */
export function Mosaic({ t, locale }: { t: Dictionary["hero"]; locale: Locale }) {
  const rtl = locale === "ar";
  /** Mirrors a centre point in Arabic. */
  const x = (value: number) => (rtl ? S - value : value);
  const line = `M${x(84)} 190V312Q${x(84)} 360 ${x(132)} 360H${x(452)}Q${x(500)} 360 ${x(500)} 408V450`;

  return (
    <div role="img" aria-label={t.picture} className="mosaic @container relative aspect-square w-full overflow-hidden">
      <svg viewBox={`0 0 ${S} ${S}`} className="block size-full" aria-hidden="true" focusable="false">
        <rect width={S} height={200.5} fill={zafaran} />
        <rect y={200} width={S} height={200.5} fill="var(--color-firuz-pale)" />
        <rect y={400} width={S} height={200} fill={oud} />

        {/* The customer */}
        <circle cx={x(84)} cy={96} r={31} fill={oud} />
        <path d={`M${x(84) - 58} 200a58 58 0 0 1 116 0Z`} fill={oud} />

        {/* The line, and the agent it runs through */}
        <path d={line} fill="none" stroke={oud} strokeWidth={26} />
        <path d={ring(300, 312, 48)} fill="none" stroke={oud} strokeWidth={26} />
        <path d={`M${x(500)} 400V460`} stroke={firuz} strokeWidth={26} />
        <path d={line} pathLength={1} fill="none" stroke="var(--color-firuz-bright)" strokeWidth={5} className="signal" style={at(700)} />
        <path d={dot(300, 312, 24)} fill={chalk} className="settle" style={at(1300)} />
      </svg>

      <p className="bubble pop rounded-es-none bg-chalk" style={{ ...at(150), insetInlineStart: "28%", width: "46%", top: "6%" }}>
        {t.request}
      </p>
      <p className="bubble pop rounded-se-none bg-firuz" style={{ ...at(2000), insetInlineStart: "41%", width: "51%", top: "75%" }}>
        {t.reply}
      </p>
    </div>
  );
}
