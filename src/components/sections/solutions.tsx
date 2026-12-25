"use client";

import { useEffect, useRef, useState } from "react";
import { StatusDot } from "@/components/brand/status-dot";
import type { Dictionary, Locale } from "@/content";
import { useInViewOnce } from "@/lib/use-in-view";
import { SolutionArt } from "./solution-art";

/** Three everyday jobs. The pieces fall into line once, when first seen. */
export function Solutions({ t, locale }: { t: Dictionary["solutions"]; locale: Locale }) {
  const [ref, inView] = useInViewOnce<HTMLDivElement>("0px 0px -35% 0px");
  // The server sends the good outcome, so it shows even without JavaScript.
  const [ordered, setOrdered] = useState(true);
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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setOrdered(inView), inView ? 700 : 0);
    return () => window.clearTimeout(timer);
  }, [inView]);

  return (
    <section id="solutions" className="pt-[clamp(4.5rem,9vw,8.5rem)]">
      <h2 className="type-title shell">{t.title}</h2>

      <div ref={ref} className="mt-10 overflow-hidden bg-firuz-pale lg:mt-14">
        {/* On phones the scenes sit in a row you swipe through; the line runs on from card to card. */}
        <ul ref={track} tabIndex={0} aria-label={t.title} className="swipe mx-auto max-w-[90rem] md:grid md:grid-cols-3">
          {t.items.map((item, i) => (
            <li key={item.id} data-index={i} className="pt-8 md:pt-10 lg:pt-12">
              <SolutionArt id={item.id} ordered={ordered} rtl={locale === "ar"} />
              <div className="ps-[clamp(1.25rem,4.5vw,4rem)] pe-5 pt-3 pb-8 lg:pb-14">
                <h3 className="type-heading">{item.name}</h3>
                <p className="mt-2 max-w-[34ch]">{item.text}</p>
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
