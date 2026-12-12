"use client";

import { useState } from "react";
import { Nuqta } from "@/components/brand/nuqta";
import type { Dictionary } from "@/content";

type Process = Dictionary["process"];

/** The customer's sign-off stands between Validate and Launch. */
const GATE_BEFORE = 4;

export function Process({ t }: { t: Process }) {
  const [scope, setScope] = useState(0);
  const included = t.scopes[scope].stages;

  return (
    <section id="process" className="bg-firuz-pale">
      <div className="shell section-y">
        <h2 className="type-title max-w-[50rem]">{t.title}</h2>
        <p className="type-lead mt-5 max-w-[40rem] text-stone">{t.lead}</p>

        <div role="group" aria-labelledby="scope-label" className="mt-10 lg:mt-14">
          <p id="scope-label" className="type-strong">
            {t.scopeLabel}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {t.scopes.map((item, i) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={i === scope}
                onClick={() => setScope(i)}
                className={`btn min-h-12 rounded-[3px] border px-5 py-2 ${
                  i === scope ? "border-oud bg-oud text-plaster" : "border-oud/40 hover:border-oud"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <ol className="mt-14 lg:mt-24 lg:grid lg:grid-cols-6">
          {t.stages.map((stage, i) => {
            const on = included.includes(i);
            return (
              <li key={stage.name} className="relative grid grid-cols-[2.5rem_1fr] gap-x-4 lg:row-span-3 lg:grid-cols-none lg:grid-rows-subgrid lg:gap-0">
                {i === GATE_BEFORE && (
                  <p className="type-small type-strong col-span-2 mb-6 flex items-center gap-3 lg:absolute lg:bottom-full lg:mb-0 lg:-translate-x-3 lg:flex-col lg:items-start lg:gap-1 rtl:lg:translate-x-3">
                    <span>{t.gate}</span>
                    <span aria-hidden="true" className="h-2.5 flex-1 bg-oud lg:-mb-4 lg:h-14 lg:w-2.5 lg:flex-none" />
                  </p>
                )}

                {/* Line and dot */}
                <div aria-hidden="true" className="relative flex justify-center lg:h-9 lg:items-center lg:justify-start">
                  <span
                    className={`absolute inset-y-0 w-2.5 transition-colors duration-200 lg:inset-x-0 lg:inset-y-auto lg:h-2.5 lg:w-auto ${on ? "bg-oud" : "bg-oud/15"}`}
                  />
                  <span className="relative h-fit bg-firuz-pale pt-1.5 pb-1 lg:px-2 lg:py-0 lg:ps-0">
                    <Nuqta size={34} state={on ? "verified" : "claimed"} className={on ? "text-firuz-deep" : "text-oud/40"} />
                  </span>
                </div>

                <div className={`pb-10 transition-colors duration-200 lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:pe-6 lg:pt-5 lg:pb-0 ${on ? "" : "text-stone"}`}>
                  <div>
                    <h3 className="type-heading lg:max-xl:text-[1.35rem]">
                      {stage.name}
                      <span className="sr-only"> ({on ? t.included : t.notIncluded})</span>
                    </h3>
                    <p className="mt-2 max-w-[46ch]">{stage.text}</p>
                  </div>
                  <p className="type-small mt-4">
                    <span className="block text-stone">{t.receive}</span>
                    <span className="type-strong">{stage.out}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
