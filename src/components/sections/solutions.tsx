"use client";

import { useEffect, useRef, useState } from "react";
import { Nuqta } from "@/components/brand/nuqta";
import type { Dictionary, Locale } from "@/content";
import { useInViewOnce } from "@/lib/use-in-view";
import { SolutionArt } from "./solution-art";

/** Three everyday jobs, before and after. One switch moves all three. */
export function Solutions({ t, locale }: { t: Dictionary["solutions"]; locale: Locale }) {
  const [ref, inView] = useInViewOnce<HTMLDivElement>("0px 0px -35% 0px");
  // The server sends the good outcome, so it shows even without JavaScript.
  const [ordered, setOrdered] = useState(true);
  const touched = useRef(false);

  // Off screen, start from the mess. Once it is seen, put it in order.
  useEffect(() => {
    if (touched.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(
      () => {
        if (!touched.current) setOrdered(inView);
      },
      inView ? 1100 : 0,
    );
    return () => window.clearTimeout(timer);
  }, [inView]);

  const choose = (next: boolean) => {
    touched.current = true;
    setOrdered(next);
  };

  return (
    <section id="solutions" className="pt-[clamp(4.5rem,9vw,8.5rem)]">
      <div className="shell flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
        <h2 className="type-title max-w-[14em]">{t.title}</h2>
        <div role="group" aria-label={t.switchLabel} className="flex rounded-[10px] bg-firuz-pale p-1">
          {[false, true].map((value) => (
            <button
              key={String(value)}
              type="button"
              aria-pressed={ordered === value}
              onClick={() => choose(value)}
              className={`btn dot-trigger type-strong flex min-h-11 items-center gap-2.5 rounded-[7px] px-5 ${
                ordered === value ? "bg-oud text-plaster" : "hover:bg-chalk/60"
              }`}
            >
              <Nuqta size={11} className={ordered === value ? "text-firuz-bright" : "text-firuz-deep"} />
              {value ? t.after : t.before}
            </button>
          ))}
        </div>
      </div>

      <div ref={ref} className="mt-12 overflow-hidden bg-firuz-pale lg:mt-16">
        <ul className="mx-auto grid max-w-[90rem] md:grid-cols-3">
          {t.items.map((item) => (
            <li key={item.id} className="pt-8 md:pt-10 lg:pt-12">
              <SolutionArt id={item.id} ordered={ordered} rtl={locale === "ar"} />
              <div className="ps-[clamp(1.25rem,4.5vw,4rem)] pe-5 pt-3 pb-8 lg:pb-14">
                <h3 className="type-heading">{item.name}</h3>
                {/* Both texts share one cell, so nothing moves when they swap. */}
                <div className="mt-2 grid max-w-[34ch]">
                  {[item.before, item.after].map((text, i) => (
                    <p key={text} className="crossfade col-start-1 row-start-1" data-shown={ordered === (i === 1)}>
                      {text}
                    </p>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
