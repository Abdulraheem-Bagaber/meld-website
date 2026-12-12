"use client";

import { useState, type CSSProperties } from "react";
import { Nuqta } from "@/components/brand/nuqta";
import type { Dictionary } from "@/content";

type Integrations = Dictionary["integrations"];

/** Tooth heights in rem. Uneven on purpose, like the letters of an inscription. */
const above = [7, 3.5, 9, 5, 7.5, 4];
const below = [4.5, 8, 3.5, 6.5, 5];

export function Integrations({ t }: { t: Integrations }) {
  const [active, setActive] = useState(0);
  const current = t.systems[active];

  const system = (i: number, height: number, down: boolean) => (
    <li key={t.systems[i].name} className="lg:flex lg:flex-col">
      <button
        type="button"
        aria-pressed={i === active}
        onClick={() => setActive(i)}
        style={{ "--tooth": `${height}rem` } as CSSProperties}
        className={`dot-trigger group flex min-h-14 w-full items-center text-start lg:min-h-0 ${down ? "lg:flex-col-reverse" : "lg:flex-col"} lg:items-start`}
      >
        <span className={`order-last flex items-center gap-2.5 ps-3 lg:order-none lg:ps-0 ${down ? "lg:pt-4" : "lg:pb-4"}`}>
          <Nuqta size={16} className="text-firuz" />
          <span className="type-strong text-[1.125rem] leading-tight transition-colors duration-150 group-aria-pressed:text-oud lg:text-stone lg:group-hover:text-oud">
            {t.systems[i].name}
          </span>
        </span>
        <span aria-hidden="true" className={`tooth ${down ? "tooth-down" : ""}`}>
          <span className="tooth-signal" />
        </span>
      </button>
      {i === active && <p className="swap max-w-[44ch] ps-[4.4rem] pb-4 text-stone lg:hidden">{t.systems[i].text}</p>}
    </li>
  );

  return (
    <section className="shell section-y pt-0">
      <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
        <h2 className="type-title lg:col-span-7">{t.title}</h2>
        <p className="type-lead text-stone lg:col-span-5">{t.lead}</p>
      </div>

      <div className="relative mt-12 lg:mt-16">
        <div className="relative ps-6 lg:ps-0">
          {/* The agent: the line every system joins */}
          <div className="absolute inset-y-0 start-0 w-6 bg-oud lg:hidden" aria-hidden="true" />
          <ul className="lg:grid lg:grid-cols-6 lg:items-end lg:gap-x-4 lg:ps-10">{above.map((h, i) => system(i, h, false))}</ul>
          <div className="type-heading relative z-10 hidden h-20 items-center bg-oud px-10 text-plaster lg:flex">{t.agent}</div>
          <ul className="lg:grid lg:grid-cols-5 lg:gap-x-4 lg:ps-36">{below.map((h, i) => system(i + above.length, h, true))}</ul>
        </div>
      </div>

      <div role="status" className="mt-10 hidden min-h-28 lg:block">
        <p key={active} className="swap type-heading max-w-[44rem]">
          <span className="text-firuz-deep">{current.name}.</span> {current.text}
        </p>
      </div>
      <p className="type-small mt-8 max-w-[70ch] text-stone lg:mt-4">{t.note}</p>
    </section>
  );
}
