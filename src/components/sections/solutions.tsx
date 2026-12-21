"use client";

import { useEffect, useRef, useState } from "react";
import { StatusDot } from "@/components/brand/status-dot";
import type { Dictionary, Locale } from "@/content";
import { useInViewOnce } from "@/lib/use-in-view";
import { SolutionArt } from "./solution-art";

/** Three everyday jobs, before and after. One switch moves all three. */
export function Solutions({ t, locale }: { t: Dictionary["solutions"]; locale: Locale }) {
  const [ref, inView] = useInViewOnce<HTMLDivElement>("0px 0px -35% 0px");
  // The server sends the good outcome, so it shows even without JavaScript.
  const [ordered, setOrdered] = useState(true);
  const touched = useRef(false);
  // Which scene is in view when they swipe on a phone
  const [shown, setShown] = useState(0);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setShown(Number((entry.target as HTMLElement).dataset.index));
      },
      { root: list, threshold: 0.6 },
    );
    list.querySelectorAll("li").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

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
              <StatusDot size={11} className={ordered === value ? "text-firuz-bright" : "text-firuz-deep"} />
              {value ? t.after : t.before}
            </button>
          ))}
        </div>
      </div>

      <div ref={ref} className="mt-12 overflow-hidden bg-firuz-pale lg:mt-16">
        {/* On phones the scenes sit in a row you swipe through; the line runs on from card to card. */}
        <ul ref={track} tabIndex={0} aria-label={t.title} className="swipe mx-auto max-w-[90rem] md:grid md:grid-cols-3">
          {t.items.map((item, i) => (
            <li key={item.id} data-index={i} className="pt-8 md:pt-10 lg:pt-12">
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
        <div aria-hidden="true" className="flex justify-center gap-2.5 pb-6 md:hidden">
          {t.items.map((item, i) => (
            <StatusDot key={item.id} size={11} state={i === shown ? "verified" : "claimed"} className="text-firuz-deep" />
          ))}
        </div>
      </div>
    </section>
  );
}
