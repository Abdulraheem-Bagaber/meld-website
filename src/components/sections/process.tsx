import { mark, dot } from "@/config/logo";
import type { Dictionary } from "@/content";

const oud = "var(--color-oud)";
const firuz = "var(--color-firuz)";
const zafaran = "var(--color-zafaran)";

/** The MELD mark being made: talked over, drawn, built, looked after. */
function Stage({ step }: { step: number }) {
  const built = step >= 2;
  const dashes = built ? undefined : "13 10";
  return (
    <svg viewBox="0 30 220 210" className="h-20 w-auto overflow-visible min-[25rem]:h-28 sm:h-32 lg:h-40" aria-hidden="true" focusable="false">
      {step === 0 ? (
        <>
          <path d="M14 56H174V204L136 168H14Z" fill={zafaran} stroke={zafaran} strokeWidth={24} strokeLinejoin="round" />
          {[52, 94, 136].map((x) => (
            <path key={x} d={dot(x, 112, 14)} fill={oud} />
          ))}
        </>
      ) : (
        <g>
          <g fill="none" stroke={oud} strokeWidth={built ? mark.stroke : 5} strokeDasharray={dashes}>
            {mark.lines.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          {mark.dots.map((d) => (
            <path key={d} d={d} fill={built ? firuz : "none"} stroke={built ? firuz : oud} strokeWidth={built ? 0 : 5} strokeDasharray={dashes} />
          ))}
          {step === 3 &&
            [0, 1, 2, 3, 4].map((i) => {
              const angle = ((-150 + i * 30) * Math.PI) / 180;
              return <path key={i} d={dot(85 + 98 * Math.cos(angle), 160 + 98 * Math.sin(angle), 12)} fill={zafaran} />;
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
          <li key={step.name} className="grid grid-cols-[5rem_1fr] items-center gap-x-4 min-[25rem]:grid-cols-[7.5rem_1fr] min-[25rem]:gap-x-5 sm:block">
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
