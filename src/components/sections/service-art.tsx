import type { ReactNode } from "react";
import { nuqta, ring, tooth } from "@/config/logo";

const oud = "var(--color-oud)";
const chalk = "var(--color-chalk)";
const firuz = "var(--color-firuz)";
const zafaran = "var(--color-zafaran)";

/** One small tile per service, cut from the same wall as the hero. */
const art: Record<string, { field: string; drawing: ReactNode }> = {
  // Looking for the one spot worth working on
  consulting: {
    field: zafaran,
    drawing: (
      <>
        <path d={ring(54, 52, 27)} fill="none" stroke={oud} strokeWidth={12} />
        <path d="M74 72L102 100" stroke={oud} strokeWidth={12} />
        <path d={nuqta(54, 52, 11)} fill={oud} />
      </>
    ),
  },
  // An agent that talks
  implementation: {
    field: oud,
    drawing: (
      <>
        <path d="M30 34H90V96L72 80H30Z" fill={firuz} stroke={firuz} strokeWidth={10} strokeLinejoin="round" />
        <path d={nuqta(47, 57, 8)} fill={oud} />
        <path d={nuqta(73, 57, 8)} fill={oud} />
      </>
    ),
  },
  // Two systems that fit each other
  integration: {
    field: firuz,
    drawing: (
      <>
        <path d={`${tooth(24, 40, 120, 16)}${tooth(60, 30, 120, 16)}${tooth(96, 44, 120, 16)}M0 100H120V120H0Z`} fill={oud} />
        <path transform="rotate(180 60 60)" d={`${tooth(42, 36, 120, 16)}${tooth(78, 44, 120, 16)}M0 100H120V120H0Z`} fill={zafaran} />
      </>
    ),
  },
  // Claimed on the outside, proven on the inside
  qa: {
    field: "var(--color-firuz-pale)",
    drawing: (
      <>
        <path d={nuqta(60, 60, 42)} fill="none" stroke={oud} strokeWidth={10} />
        <path d={nuqta(60, 60, 21)} fill={firuz} />
      </>
    ),
  },
  // Care that keeps coming round
  managed: {
    field: "var(--color-firuz-deep)",
    drawing: (
      <>
        <path d={ring(60, 60, 21)} fill="none" stroke={chalk} strokeWidth={11} />
        {Array.from({ length: 8 }, (_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          return <path key={i} d={nuqta(60 + 43 * Math.cos(angle), 60 + 43 * Math.sin(angle), 7)} fill={i === 7 ? zafaran : firuz} />;
        })}
      </>
    ),
  },
};

export function ServiceArt({ id, className = "" }: { id: string; className?: string }) {
  const { field, drawing } = art[id];
  return (
    <svg viewBox="0 0 120 120" className={`block ${className}`} style={{ background: field }} aria-hidden="true" focusable="false">
      {drawing}
    </svg>
  );
}
