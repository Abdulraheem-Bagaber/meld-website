"use client";

import { useState } from "react";
import { nuqta, ring, tooth } from "@/config/logo";
import type { Dictionary } from "@/content";
import { useRoving } from "@/lib/use-roving";

type Solutions = Dictionary["solutions"];

/** People are open rings, the agent a closed one, systems are teeth, a check is the dot. */
function StepGlyph({ role }: { role: string }) {
  return (
    <svg viewBox="0 0 64 64" className="size-16 shrink-0 bg-plaster" aria-hidden="true" focusable="false">
      {role === "system" ? (
        <path d={`${tooth(14, 12, 54, 12)}${tooth(32, 12, 54, 12)}${tooth(50, 12, 54, 12)}M8 46H56V58H8Z`} fill="var(--color-oud)" />
      ) : role === "agent" ? (
        <>
          <path d={ring(32, 32, 25)} fill="var(--color-oud)" />
          <path d={nuqta(32, 32, 11)} fill="var(--color-plaster)" />
        </>
      ) : role === "check" ? (
        <path d={nuqta(32, 32, 27)} fill="var(--color-firuz)" />
      ) : (
        <path d={ring(32, 32, 19)} fill="none" stroke="var(--color-oud)" strokeWidth={12} />
      )}
    </svg>
  );
}

export function DepartmentTabs({ t }: { t: Solutions }) {
  const [active, setActive] = useState(0);
  const { onKeyDown, register } = useRoving(t.departments.length, setActive);

  return (
    <div className="mt-12 lg:mt-16">
      <div role="tablist" aria-label={t.tablist} className="grid grid-cols-2 gap-px border border-oud bg-oud sm:flex sm:gap-0 sm:border-0 sm:border-b-8 sm:bg-transparent">
        {t.departments.map((dept, i) => {
          const selected = i === active;
          return (
            <button
              key={dept.id}
              ref={register(i)}
              type="button"
              role="tab"
              id={`dept-${dept.id}`}
              aria-selected={selected}
              aria-controls={`dept-panel-${dept.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(event) => onKeyDown(event, i)}
              className={`type-strong relative min-h-14 px-4 text-start transition-colors duration-150 focus-visible:z-10 sm:px-7 ${
                selected ? "pen-tab bg-oud text-plaster" : "bg-plaster text-stone hover:text-oud"
              }`}
            >
              {dept.name}
            </button>
          );
        })}
      </div>

      {t.departments.map((dept, i) => (
        <div
          key={dept.id}
          role="tabpanel"
          id={`dept-panel-${dept.id}`}
          aria-labelledby={`dept-${dept.id}`}
          tabIndex={0}
          hidden={i !== active}
          className="swap pt-10 lg:pt-14"
        >
          <div className="grid gap-x-10 gap-y-9 lg:grid-cols-12">
            <p className="type-heading lg:col-span-6">{dept.benefit}</p>
            <div className="lg:col-span-5 lg:col-start-8">
              <h3 className="type-small text-stone">{t.agentsTitle}</h3>
              <dl className="mt-2">
                {dept.agents.map((agent) => (
                  <div key={agent.name} className="border-t border-line py-3">
                    <dt className="type-strong">{agent.name}</dt>
                    <dd className="type-small text-pretty text-stone">{agent.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-12 lg:mt-16">
            <h3>
              <span className="type-small block font-sans text-stone">{t.example}</span>
              <span className="type-heading">{dept.scenario}</span>
            </h3>
            <ol className="relative mt-8 grid gap-y-8 lg:grid-cols-5 lg:gap-x-6">
              {/* The line every step sits on */}
              <li aria-hidden="true" className="absolute start-[1.625rem] top-8 bottom-8 w-3 bg-oud lg:inset-x-0 lg:top-[1.625rem] lg:bottom-auto lg:h-3 lg:w-auto" />
              {dept.steps.map((step, n) => (
                <li key={n} className="relative flex items-center gap-5 lg:block">
                  <span className="flex bg-plaster py-1 lg:w-fit lg:-ms-1.5 lg:pe-3 lg:py-0">
                    <StepGlyph role={step.role} />
                  </span>
                  <span className="block lg:mt-4 lg:pe-3">
                    <span className="type-strong block">{t.roles[step.role as keyof typeof t.roles]}</span>
                    <span className="text-stone">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ))}
    </div>
  );
}
