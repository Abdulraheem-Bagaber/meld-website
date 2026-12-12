"use client";

import { Fragment, useState, type ReactNode } from "react";
import { Nuqta } from "@/components/brand/nuqta";
import { ButtonLink } from "@/components/ui/button";
import type { Dictionary } from "@/content";
import { chooseService } from "@/lib/choose-service";

/**
 * One set of disclosure buttons that works as a stacked list on small screens
 * (each panel opens under its button) and as an index with a side panel on
 * large ones. Every panel stays in the HTML.
 */
export function ServiceExplorer({ t, art }: { t: Dictionary["services"]; art: ReactNode[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="mt-12 lg:mt-16 lg:grid lg:grid-cols-12 lg:grid-rows-[repeat(5,auto)_1fr] lg:gap-x-14">
      {t.items.map((item, i) => {
        const active = open === i;
        return (
          <Fragment key={item.id}>
            <h3 className="border-t border-line lg:col-span-5 lg:col-start-1" style={{ gridRow: i + 1 }}>
              <button
                type="button"
                id={`service-${item.id}`}
                aria-expanded={active}
                aria-controls={`service-panel-${item.id}`}
                onClick={() => setOpen(i)}
                className={`dot-trigger type-heading flex w-full items-center gap-4 py-5 text-start transition-colors duration-150 lg:py-6 ${
                  active ? "text-oud" : "text-stone hover:text-oud"
                }`}
              >
                <Nuqta size={18} className="text-firuz" />
                {item.name}
              </button>
            </h3>
            <div
              id={`service-panel-${item.id}`}
              role="region"
              aria-labelledby={`service-${item.id}`}
              hidden={!active}
              className="swap pb-10 lg:col-span-7 lg:col-start-6 lg:row-span-full lg:row-start-1 lg:pb-0"
            >
              {art[i]}
              <p className="type-heading mt-7 text-balance">{item.promise}</p>
              <div className="mt-4 grid gap-x-10 gap-y-7 sm:grid-cols-[3fr_2fr]">
                <div>
                  <p className="max-w-[58ch] text-stone">{item.body}</p>
                  <ButtonLink href="#contact" variant="quiet" className="mt-7" onClick={() => chooseService(item.id)}>
                    {t.cta}
                  </ButtonLink>
                </div>
                <div>
                  <h4 className="type-strong type-small">{t.includes}</h4>
                  <ul className="type-small mt-2 text-stone">
                    {item.includes.map((line) => (
                      <li key={line} className="border-t border-line py-1.5 first:border-t-0">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
