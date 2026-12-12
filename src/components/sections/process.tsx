import { mark, nuqta } from "@/config/logo";
import type { Dictionary } from "@/content";

const oud = "var(--color-oud)";
const firuz = "var(--color-firuz)";
const zafaran = "var(--color-zafaran)";

/** The letter ق being made: talked over, drawn, built, looked after. */
function Stage({ step }: { step: number }) {
  const built = step >= 2;
  const dashes = built ? undefined : "13 10";
  return (
    <svg viewBox="0 -6 188 246" className="overflow-visible h-28 w-auto sm:h-32 lg:h-40" aria-hidden="true" focusable="false">
      {step === 0 ? (
        <>
          <path d="M14 56H174V204L136 168H14Z" fill={zafaran} stroke={zafaran} strokeWidth={24} strokeLinejoin="round" />
          {[52, 94, 136].map((x) => (
            <path key={x} d={nuqta(x, 112, 14)} fill={oud} />
          ))}
        </>
      ) : (
        <g transform="translate(-12 0)">
          <g fill="none" stroke={oud} strokeWidth={built ? mark.stroke : 5} strokeDasharray={dashes}>
            {mark.lines.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          {built && <path d={mark.fills[0]} fill={oud} />}
          {mark.dots.map((d) => (
            <path key={d} d={d} fill={built ? firuz : "none"} stroke={built ? firuz : oud} strokeWidth={built ? 0 : 5} strokeDasharray={dashes} />
          ))}
          {step === 3 &&
            [0, 1, 2, 3, 4].map((i) => {
              const angle = ((-44 + i * 22) * Math.PI) / 180;
              return <path key={i} d={nuqta(104 + 108 * Math.cos(angle), 124 + 108 * Math.sin(angle), 11)} fill={zafaran} />;
            })}
        </g>
      )}
    </svg>
  );
}

export function Process({ t }: { t: Dictionary["process"] }) {
  return (
    <section id="process" className="shell section-y">
      <h2 className="type-title max-w-[15em]">{t.title}</h2>
      <ol className="mt-12 grid gap-y-10 sm:grid-cols-2 sm:gap-x-10 lg:mt-20 lg:grid-cols-4 lg:gap-x-8">
        {t.steps.map((step, i) => (
          <li key={step.name} className="grid grid-cols-[7.5rem_1fr] items-center gap-x-5 sm:block">
            <Stage step={i} />
            <div className="sm:mt-6">
              <h3 className="type-heading">
                <span className="tabular-nums text-firuz-deep">{i + 1}.</span> {step.name}
              </h3>
              <p className="mt-2 max-w-[30ch] text-stone">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
